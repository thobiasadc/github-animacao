(function () {
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  const cacheImagens = {};
  const cacheLottie = {};

  function carregarImagem(nome) {
    if (!nome) return null;
    if (!cacheImagens[nome]) {
      const img = new Image();
      img.src = `../../assets/${nome}`;
      cacheImagens[nome] = img;
    }
    return cacheImagens[nome].complete && cacheImagens[nome].naturalWidth > 0 ? cacheImagens[nome] : null;
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * clamp(t, 0, 1); }

  // Easing estilo GSAP (deterministico quadro a quadro)
  function easeOutBack(x) {
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  function desenharCenario(W, H, tipo, scrollX) {
    const imgBg = carregarImagem(`${tipo}.png`);
    if (imgBg) {
      ctx.drawImage(imgBg, 0, 0, W, H);
      return;
    }

    if (tipo === 'floresta') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#020617'); g.addColorStop(0.65, '#0f172a'); g.addColorStop(1, '#064e3b');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // Lua cheia ao fundo
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(W * 0.78, H * 0.16, 42, 0, Math.PI * 2); ctx.fill();
      // Pinheiros em parallax
      for (let i = 0; i < 6; i++) {
        const tx = ((i * 155 - scrollX * 0.45) % (W + 160) + (W + 160)) % (W + 160) - 80;
        ctx.fillStyle = '#3f2e21'; ctx.fillRect(tx - 12, H * 0.48, 24, H * 0.26);
        ctx.fillStyle = i % 2 === 0 ? '#065f46' : '#047857';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.24); ctx.lineTo(tx - 65, H * 0.52); ctx.lineTo(tx + 65, H * 0.52); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(tx, H * 0.34); ctx.lineTo(tx - 78, H * 0.62); ctx.lineTo(tx + 78, H * 0.62); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#064e3b'; ctx.fillRect(0, H * 0.72, W, H * 0.05);
      ctx.fillStyle = '#1e293b'; ctx.fillRect(0, H * 0.77, W, H * 0.23);
    } else if (tipo === 'sala' || tipo === 'cozinha') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, tipo === 'sala' ? '#1e293b' : '#fef3c7');
      g.addColorStop(1, tipo === 'sala' ? '#0f172a' : '#fde68a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = tipo === 'sala' ? '#78350f' : '#94a3b8';
      ctx.fillRect(0, H * 0.72, W, H * 0.28);
    } else if (tipo === 'lava' || tipo === 'torre') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#2e1065'); g.addColorStop(0.7, '#991b1b'); g.addColorStop(1, '#f97316');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(15,23,42,0.45)';
      for (let i = 0; i < 4; i++) {
        const px = ((i * 210 - scrollX * 0.6) % (W + 140) + (W + 140)) % (W + 140) - 70;
        ctx.fillRect(px, 0, 65, H * 0.74);
      }
      ctx.fillStyle = '#ea580c'; ctx.fillRect(0, H * 0.74, W, H * 0.26);
    } else {
      // Cenario padrao: mundo de blocos dia
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0284c7'); g.addColorStop(1, '#bae6fd');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (let i = 0; i < 4; i++) {
        const nx = ((i * 220 - scrollX * 0.35) % (W + 180) + (W + 180)) % (W + 180) - 90;
        ctx.beginPath(); ctx.roundRect(nx, H * (0.14 + (i % 2) * 0.09), 130, 38, 20); ctx.fill();
      }
      ctx.fillStyle = '#16a34a'; ctx.fillRect(0, H * 0.72, W, H * 0.05);
      ctx.fillStyle = '#854d0e'; ctx.fillRect(0, H * 0.77, W, H * 0.23);
    }
  }

  function desenharAtor(opts) {
    const { tipo = 'bento', sprite = null, x, y, chaoY, escala = 1, dir = 1, acao = 'parado', falando = false, expressao = 'normal', frame = 0, t = 0 } = opts;

    // Sombra de contato no chao (encolhe quando pula)
    const alturaDoChao = Math.max(0, chaoY - y);
    const fatorSombra = clamp(1 - alturaDoChao / 320, 0.35, 1);
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x, chaoY + 185 * escala, 68 * escala * fatorSombra, 16 * escala * fatorSombra, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Squash & Stretch (esmaga e estica no pulo)
    let sx = 1, sy = 1;
    if (acao === 'pulando') {
      const ciclo = Math.sin(t * 7);
      sx = ciclo > 0 ? 0.90 : 1.12;
      sy = ciclo > 0 ? 1.12 : 0.88;
    }

    // Se houver PNG personalizado em assets/ (ex: bento.png), usa ele!
    const imgSprite = carregarImagem(sprite || `${tipo}.png`);
    if (imgSprite) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(escala * dir * sx, escala * sy);
      const wImg = 220, hImg = 320;
      ctx.drawImage(imgSprite, -wImg / 2, -hImg / 2, wImg, hImg);
      ctx.restore();
      return;
    }

    // Caso contrario, usa o boneco vetorial articulado padrao
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(escala * dir * sx, escala * sy);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';

    const andando = acao === 'correndo' ? 1.4 : (acao === 'andando' ? 0.9 : 0);
    const passo = acao === 'pulando' ? 0.6 : Math.sin(t * 15) * andando * 0.55;
    const paleta = {
      bento:   { camisa: '#facc15', calca: '#1d4ed8', cabelo: '#2563eb' },
      crianca: { camisa: '#38bdf8', calca: '#1e3a8a', cabelo: '#78350f' },
      lobo:    { camisa: '#475569', calca: '#334155', cabelo: '#64748b', pele: '#94a3b8' },
      cacador: { camisa: '#991b1b', calca: '#1c1917', cabelo: '#451a03' },
      mae:   { camisa: '#ec4899', calca: '#1e3a8a', cabelo: '#451a03' },
      avo:   { camisa: '#c084fc', calca: '#581c87', cabelo: '#e2e8f0' },
      rival: { camisa: '#ef4444', calca: '#7f1d1d', cabelo: '#dc2626' }
    }[tipo] || { camisa: '#38bdf8', calca: '#0f172a', cabelo: '#1e293b' };

    // Pernas e bracos
    ctx.save(); ctx.translate(-18, 122); ctx.rotate(-passo);
    ctx.fillStyle = paleta.calca; ctx.beginPath(); ctx.roundRect(-17, 0, 34, 72, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(18, 122); ctx.rotate(passo);
    ctx.fillStyle = paleta.calca; ctx.beginPath(); ctx.roundRect(-17, 0, 34, 72, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(-56, 34); ctx.rotate(passo * 0.85);
    ctx.fillStyle = paleta.camisa; ctx.beginPath(); ctx.roundRect(-15, 0, 30, 80, 10); ctx.fill(); ctx.stroke(); ctx.restore();

    // Tronco e Cabeca
    ctx.fillStyle = paleta.camisa;
    ctx.beginPath(); ctx.roundRect(-54, 28, 108, 102, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = paleta.pele || '#fde047';
    ctx.beginPath(); ctx.roundRect(-66, -106, 132, 130, 18); ctx.fill(); ctx.stroke();

    // Acessorio de cabeca
    ctx.fillStyle = paleta.cabelo;
    if (tipo === 'lobo') {
      // Orelhas pontudas de lobo
      ctx.beginPath(); ctx.moveTo(-58, -102); ctx.lineTo(-42, -148); ctx.lineTo(-16, -106); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16, -106); ctx.lineTo(42, -148); ctx.lineTo(58, -102); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (tipo === 'mae' || tipo === 'avo') {
      ctx.beginPath(); ctx.arc(-14, -124, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-70, -112, 140, 34, 14); ctx.fill(); ctx.stroke();
    } else if (tipo === 'bento') {
      ctx.beginPath(); ctx.roundRect(-68, -114, 136, 35, 12); ctx.fill(); ctx.stroke();
      ctx.fillRect(0, -94, 88, 15); ctx.strokeRect(0, -94, 88, 15);
    } else {
      ctx.fillRect(-68, -94, 136, 22); ctx.strokeRect(-68, -94, 136, 22);
    }

    // Olhos
    const piscando = (frame % 88) < 3;
    ctx.fillStyle = '#0f172a';
    if (piscando) {
      ctx.fillRect(-24, -46, 24, 6); ctx.fillRect(16, -46, 24, 6);
    } else {
      const r = expressao === 'choque' ? 14 : 10;
      ctx.beginPath(); ctx.arc(-12, -44, r, 0, Math.PI * 2); ctx.arc(30, -44, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(-9, -47, 4, 0, Math.PI * 2); ctx.arc(33, -47, 4, 0, Math.PI * 2); ctx.fill();
    }

    // Sobrancelhas e Boca
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    ctx.beginPath();
    if (expressao === 'bravo') {
      ctx.moveTo(-28, -72); ctx.lineTo(2, -60); ctx.moveTo(44, -72); ctx.lineTo(14, -60);
    } else {
      ctx.moveTo(-28, -68); ctx.lineTo(2, -72); ctx.moveTo(44, -68); ctx.lineTo(14, -72);
    }
    ctx.stroke();

    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    if (falando && Math.sin(t * 22) > -0.2) {
      ctx.ellipse(10, -8, 17, 10 + Math.abs(Math.sin(t * 22)) * 12, 0, 0, Math.PI * 2);
    } else if (expressao === 'choque') {
      ctx.arc(10, -6, 15, 0, Math.PI * 2);
    } else {
      ctx.arc(10, -14, 19, 0.15 * Math.PI, 0.85 * Math.PI);
    }
    ctx.fill(); ctx.stroke();

    if (expressao === 'choque') {
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-52, -75); ctx.quadraticCurveTo(-64, -50, -52, -44); ctx.quadraticCurveTo(-40, -50, -52, -75); ctx.fill(); ctx.stroke();
    }

    ctx.save(); ctx.translate(50, 40); ctx.rotate(-passo * 0.85);
    ctx.fillStyle = paleta.camisa; ctx.beginPath(); ctx.roundRect(-14, 0, 28, 76, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.restore();
  }

  function desenharHUD(W, H, hud, t) {
    if (!hud) return;
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.beginPath(); ctx.roundRect(W * 0.06, H * 0.05, W * 0.88, H * 0.062, 16); ctx.fill();

    const vida = hud.vida !== undefined ? hud.vida : 1.0;
    ctx.fillStyle = '#334155'; ctx.fillRect(W * 0.10, H * 0.070, W * 0.34, 16);
    ctx.fillStyle = vida > 0.3 ? '#22c55e' : '#ef4444';
    ctx.fillRect(W * 0.10, H * 0.070, W * 0.34 * vida, 16);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(W * 0.10, H * 0.070, W * 0.34, 16);

    const moedas = hud.moedas !== undefined ? hud.moedas : Math.floor(t * 25);
    ctx.fillStyle = '#facc15';
    ctx.font = `900 ${Math.round(W * 0.035)}px system-ui, sans-serif`;
    ctx.textAlign = 'right';
    ctx.fillText(`FASE ${hud.fase || 1}  Ã¢â‚¬Â¢  $${moedas}`, W * 0.90, H * 0.090);

    if (hud.botao) {
      ctx.translate(W * 0.80, H * 0.63);
      ctx.fillStyle = hud.botao === 'ERRO' ? '#ef4444' : '#22c55e';
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, W * 0.082, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 ${Math.round(W * 0.030)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(hud.botao, 0, 5);
    }
    ctx.restore();
  }

  window.renderFrame = function (frame, fps) {
    if (navigator.webdriver === true) {
      canvas.width = window.innerWidth || 1080;
      canvas.height = window.innerHeight || 1920;
    } else {
      const hWin = window.innerHeight || 900;
      canvas.height = hWin;
      canvas.width = Math.round(hWin * (9 / 16));
    }
    const W = canvas.width, H = canvas.height, s = W / 540, t = frame / fps;
    const ts = window.TIMESTAMPS || window.ROTEIRO_FALLBACK || { duracao_total: 30, palavras: [], blocos_meta: [] };
    const palavras = ts.palavras || [];
    const metas = ts.blocos_meta || [];

    const atual = palavras.find(p => t >= p.start && t <= p.end);
    const ultima = palavras.filter(p => p.start <= t).pop();
    const idxBloco = atual ? atual.bloco : (ultima ? ultima.bloco : 0);
    const meta = metas[idxBloco] || {};

    // Calcula progresso interno do bloco para alternar close -> acao automaticamente
    const palsBloco = palavras.filter(p => p.bloco === idxBloco);
    const iniB = palsBloco.length ? palsBloco[0].start : 0;
    const fimB = palsBloco.length ? palsBloco[palsBloco.length - 1].end : ts.duracao_total;
    const progB = clamp((t - iniB) / Math.max(0.2, fimB - iniB), 0, 1);

    let punch = 1.0;
    if (atual && atual.destaque) {
      punch = 1.0 + 0.13 * Math.exp(-(t - atual.start) * 9);
    }

    // Direcao automatica de camera baseada no campo "camera" do roteiro.json
    const modoCam = meta.camera || 'close_depois_acao';
    let camZoom = 1.0, camX = W * 0.5, camY = H * 0.5;
    if (modoCam === 'close') {
      camZoom = 1.78; camY = H * 0.43;
    } else if (modoCam === 'close_depois_acao') {
      if (progB < 0.42) { camZoom = 1.78; camY = H * 0.43; }
      else { camZoom = 1.05; camY = H * 0.50; }
    } else if (modoCam === 'acao_depois_close') {
      if (progB < 0.62) { camZoom = 1.05; camY = H * 0.50; }
      else { camZoom = 1.80; camY = H * 0.43; }
    }

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(camZoom * punch, camZoom * punch);
    ctx.translate(-camX, -camY);

    const velScroll = (meta.acao === 'correndo' || meta.acao === 'pulando') ? 380 : 0;
    desenharCenario(W, H, meta.cenario || 'jogo_dia', t * velScroll);

    const chaoY = H * 0.54;
    const saltoY = meta.acao === 'pulando' ? Math.abs(Math.sin(t * 6.5)) * (H * 0.16) : 0;

    if (meta.rival) {
      desenharAtor({
        tipo: meta.rival,
        x: W * 0.30,
        y: chaoY,
        chaoY,
        escala: s * 0.94,
        acao: meta.acao || 'correndo',
        expressao: 'bravo',
        frame, t
      });
    }

    desenharAtor({
      tipo: meta.ator || 'bento',
      sprite: meta.sprite || null,
      x: meta.rival ? W * 0.62 : W * 0.50,
      y: chaoY - saltoY,
      chaoY,
      escala: s * 1.0,
      acao: meta.acao || 'parado',
      falando: Boolean(atual),
      expressao: meta.expressao || 'normal',
      frame, t
    });

    ctx.restore();

    desenharHUD(W, H, meta.hud || null, t);

    // Legenda cinetica na zona segura (76% da altura)
    const pal = atual || ultima;
    if (pal && pal.word && (t - pal.start) < 1.3) {
      ctx.save();
      const fontSize = Math.round(W * (pal.destaque ? 0.092 : 0.075));
      ctx.font = `900 ${fontSize}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      const texto = pal.word.toUpperCase();
      ctx.lineWidth = Math.max(8, W * 0.018);
      ctx.strokeStyle = '#000000';
      ctx.strokeText(texto, W * 0.5, H * 0.77);
      ctx.fillStyle = pal.destaque ? '#facc15' : '#ffffff';
      ctx.fillText(texto, W * 0.5, H * 0.77);
      ctx.restore();
    }
  };

  if (navigator.webdriver !== true) {
    (async function iniciarPreviewLocal() {
      // Tenta carregar timestamps.json; se ainda nao existir, monta preview direto do roteiro.json
      try {
        const rTs = await fetch('timestamps.json');
        if (rTs.ok) {
          window.TIMESTAMPS = await rTs.json();
        } else {
          throw new Error('sem timestamps');
        }
      } catch (e) {
        try {
          const rRot = await fetch('roteiro.json');
          if (rRot.ok) {
            const rot = await rRot.json();
            const palavras = [];
            let cursor = 0;
            rot.blocos.forEach((b, idx) => {
              const tokens = b.fala.split(' ');
              tokens.forEach(tok => {
                const dur = Math.max(0.22, tok.length * 0.055);
                palavras.push({
                  bloco: idx,
                  word: tok,
                  start: cursor,
                  end: cursor + dur,
                  destaque: (b.destaques || []).includes(tok.replace(/[.,!?]/g, '').toUpperCase())
                });
                cursor += dur;
              });
            });
            window.TIMESTAMPS = { duracao_total: cursor + 0.5, palavras, blocos_meta: rot.blocos };
          }
        } catch (err) {}
      }

      const audio = new Audio('voz.mp3');
      const hud = document.getElementById('hud-local');
      const btn = document.getElementById('btnPlay');
      const lbl = document.getElementById('lblTempo');
      if (hud) hud.style.display = 'flex';

      let tocando = false, f = 0;
      if (btn) {
        btn.textContent = 'Play (com som)';
        btn.onclick = () => {
          tocando = !tocando;
          btn.textContent = tocando ? 'Pausar' : 'Play';
          if (tocando) { audio.currentTime = f / 60; audio.play().catch(() => {}); }
          else { audio.pause(); }
        };
      }

      window.renderFrame(0, 60);
      setInterval(() => {
        if (tocando) {
          const dur = (window.TIMESTAMPS && window.TIMESTAMPS.duracao_total) || 35;
          if (!audio.paused && !isNaN(audio.currentTime)) {
            f = Math.floor(audio.currentTime * 60);
          } else {
            f = (f + 1) % Math.round(dur * 60);
          }
          window.renderFrame(f, 60);
          if (lbl) lbl.textContent = (f / 60).toFixed(1) + 's';
          if (f >= Math.round(dur * 60) - 2) { f = 0; audio.currentTime = 0; }
        }
      }, 1000 / 60);
    })();
  }
})();