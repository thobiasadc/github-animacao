(function () {
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  const cacheImagens = {};
  const cacheTexturas = {};

  const ELENCO_PADRAO = {
    bento:   { escalaBase: 1.00, cabeca: '#fde047', camisa: '#facc15', calca: '#1d4ed8', cabelo: '#2563eb', acessorio: 'bone' },
    crianca: { escalaBase: 0.90, cabeca: '#fed7aa', camisa: '#38bdf8', calca: '#1e3a8a', cabelo: '#78350f', acessorio: 'franja' },
    lobo:    { escalaBase: 1.05, cabeca: '#94a3b8', camisa: '#475569', calca: '#334155', cabelo: '#64748b', acessorio: 'orelhas_lobo', olhoBrilho: '#facc15' },
    cacador: { escalaBase: 1.12, cabeca: '#fdba74', camisa: '#991b1b', calca: '#1c1917', cabelo: '#451a03', acessorio: 'chapeu' },
    mae:     { escalaBase: 1.04, cabeca: '#fde047', camisa: '#ec4899', calca: '#1e3a8a', cabelo: '#451a03', acessorio: 'coque_oculos' },
    avo:     { escalaBase: 0.98, cabeca: '#fde047', camisa: '#c084fc', calca: '#581c87', cabelo: '#e2e8f0', acessorio: 'coque_oculos' },
    rival:   { escalaBase: 1.02, cabeca: '#fde047', camisa: '#ef4444', calca: '#7f1d1d', cabelo: '#dc2626', acessorio: 'faixa' }
  };
  window.ELENCO = ELENCO_PADRAO;

  function obterTextura(tipo, corBase, corDetalhe) {
    const chave = `${tipo}_${corBase}_${corDetalhe}`;
    if (cacheTexturas[chave]) return cacheTexturas[chave];
    const off = document.createElement('canvas');
    off.width = 96; off.height = 96;
    const octx = off.getContext('2d');
    octx.fillStyle = corBase;
    octx.fillRect(0, 0, 96, 96);

    if (tipo === 'grama_terra') {
      octx.fillStyle = corDetalhe;
      for (let i = 0; i < 48; i++) octx.fillRect((i * 37) % 92, (i * 53) % 92, 6, 6);
      octx.strokeStyle = 'rgba(0,0,0,0.18)'; octx.lineWidth = 2; octx.strokeRect(1, 1, 94, 94);
    } else if (tipo === 'rocha') {
      octx.fillStyle = corDetalhe;
      octx.beginPath(); octx.arc(24, 28, 16, 0, Math.PI * 2); octx.fill();
      octx.beginPath(); octx.arc(70, 66, 20, 0, Math.PI * 2); octx.fill();
    } else if (tipo === 'tecido') {
      octx.fillStyle = 'rgba(0,0,0,0.10)';
      for (let y = 0; y < 96; y += 12) octx.fillRect(0, y, 96, 4);
    }
    cacheTexturas[chave] = ctx.createPattern(off, 'repeat');
    return cacheTexturas[chave];
  }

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

  function resolverAcaoNoMomento(acaoBruta, progB, emClose) {
    // Em close de rosto, o personagem para o corpo para focar na expressao facial
    if (emClose) return 'parado';
    if (!acaoBruta) return 'parado';
    if (acaoBruta === 'parado_depois_correndo') return progB < 0.45 ? 'parado' : 'correndo';
    if (acaoBruta === 'correndo_depois_parado') return progB < 0.65 ? 'correndo' : 'parado';
    if (acaoBruta === 'parado_depois_pulando') return progB < 0.35 ? 'parado' : 'pulando';
    return acaoBruta;
  }

  function desenharCenario(W, H, tipo, scrollX, t) {
    const imgBg = carregarImagem(`${tipo}.png`);
    if (imgBg) { ctx.drawImage(imgBg, 0, 0, W, H); return; }

    if (tipo === 'floresta') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#020617'); g.addColorStop(0.55, '#0f172a'); g.addColorStop(1, '#064e3b');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      const lx = W * 0.78, ly = H * 0.16;
      const halo = ctx.createRadialGradient(lx, ly, 12, lx, ly, 180);
      halo.addColorStop(0, 'rgba(254, 240, 138, 0.98)');
      halo.addColorStop(0.30, 'rgba(186, 230, 253, 0.25)');
      halo.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(lx, ly, 180, 0, Math.PI * 2); ctx.fill();

      for (let i = 0; i < 6; i++) {
        const tx = ((i * 155 - scrollX * 0.28) % (W + 160) + (W + 160)) % (W + 160) - 80;
        ctx.fillStyle = '#064e3b';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.22); ctx.lineTo(tx - 68, H * 0.65); ctx.lineTo(tx + 68, H * 0.65); ctx.closePath(); ctx.fill();
      }
      for (let i = 0; i < 5; i++) {
        const tx = ((i * 190 - scrollX * 0.58) % (W + 200) + (W + 200)) % (W + 200) - 100;
        ctx.fillStyle = '#291d14'; ctx.fillRect(tx - 14, H * 0.48, 28, H * 0.26);
        ctx.fillStyle = '#047857';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.25); ctx.lineTo(tx - 70, H * 0.52); ctx.lineTo(tx + 70, H * 0.52); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.35); ctx.lineTo(tx - 84, H * 0.63); ctx.lineTo(tx + 84, H * 0.63); ctx.closePath(); ctx.fill();
      }
      for (let v = 0; v < 12; v++) {
        const vx = ((v * 97 - scrollX * 0.85 + Math.sin(t * 2 + v) * 25) % W + W) % W;
        const vy = H * (0.28 + (v % 5) * 0.08) + Math.cos(t * 3 + v) * 14;
        const alfa = 0.45 + 0.55 * Math.sin(t * 5 + v * 1.7);
        ctx.fillStyle = `rgba(250, 204, 21, ${alfa})`;
        ctx.beginPath(); ctx.arc(vx, vy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.save();
      ctx.translate(-(scrollX % 96), H * 0.72);
      ctx.fillStyle = obterTextura('grama_terra', '#065f46', '#10b981');
      ctx.fillRect(0, 0, W + 192, H * 0.05);
      ctx.fillStyle = obterTextura('rocha', '#1e293b', '#0f172a');
      ctx.fillRect(0, H * 0.05, W + 192, H * 0.25);
      ctx.restore();
    } else if (tipo === 'lava' || tipo === 'torre') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#1e1b4b'); g.addColorStop(0.68, '#7f1d1d'); g.addColorStop(1, '#f97316');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.translate(-(scrollX % 96), H * 0.72);
      ctx.fillStyle = obterTextura('rocha', '#334155', '#1e293b');
      ctx.fillRect(0, 0, W + 192, H * 0.06);
      ctx.restore();
      ctx.fillStyle = '#ea580c'; ctx.fillRect(0, H * 0.76, W, H * 0.24);
    } else if (tipo === 'sala' || tipo === 'cozinha') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, tipo === 'sala' ? '#1e293b' : '#fef3c7');
      g.addColorStop(1, tipo === 'sala' ? '#0f172a' : '#fde68a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = obterTextura('rocha', tipo === 'sala' ? '#78350f' : '#94a3b8', 'rgba(0,0,0,0.15)');
      ctx.fillRect(0, H * 0.72, W, H * 0.28);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0284c7'); g.addColorStop(1, '#bae6fd');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.translate(-(scrollX % 96), H * 0.72);
      ctx.fillStyle = obterTextura('grama_terra', '#16a34a', '#4ade80');
      ctx.fillRect(0, 0, W + 192, H * 0.05);
      ctx.fillStyle = obterTextura('grama_terra', '#854d0e', '#713f12');
      ctx.fillRect(0, H * 0.05, W + 192, H * 0.25);
      ctx.restore();
    }
  }

  function desenharPrimeiroPlano(W, H, tipo, scrollX) {
    if (scrollX <= 0) return;
    ctx.save();
    ctx.fillStyle = tipo === 'lava' ? 'rgba(15, 23, 42, 0.82)' : 'rgba(2, 6, 23, 0.78)';
    for (let i = 0; i < 3; i++) {
      const fx = ((i * 340 - scrollX * 1.85) % (W + 260) + (W + 260)) % (W + 260) - 130;
      ctx.beginPath();
      ctx.arc(fx, H * 0.76, 55, Math.PI, 0);
      ctx.arc(fx + 42, H * 0.77, 42, Math.PI, 0);
      ctx.fill();
    }
    ctx.restore();
  }

  function desenharAtor(opts) {
    const {
      tipo = 'bento', sprite = null, x, y, chaoY, escala = 1, dir = 1,
      acao = 'parado', personagemFalando = false, expressao = 'normal',
      cenario = 'jogo_dia', frame = 0, t = 0
    } = opts;
    const ficha = (window.ELENCO && window.ELENCO[tipo]) || ELENCO_PADRAO.bento;
    const esc = escala * (ficha.escalaBase || 1);

    const alturaDoChao = Math.max(0, chaoY - y);
    const fatorSombra = clamp(1 - alturaDoChao / 320, 0.35, 1);
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(x, chaoY + 185 * esc, 68 * esc * fatorSombra, 16 * esc * fatorSombra, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (acao === 'correndo' || acao === 'andando') {
      ctx.save();
      for (let p = 0; p < 3; p++) {
        const cicloP = ((t * 4 + p * 0.33) % 1);
        const px = x - dir * (35 + cicloP * 75) * esc;
        const py = chaoY + (175 - cicloP * 32) * esc;
        ctx.fillStyle = `rgba(226, 232, 240, ${(1 - cicloP) * 0.45})`;
        ctx.beginPath(); ctx.arc(px, py, (12 - cicloP * 8) * esc, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    let sx = 1.0, sy = 1.0, inclinacao = 0, bobY = 0;
    const emMovimento = (acao === 'correndo' || acao === 'andando');
    if (acao === 'correndo') {
      inclinacao = 0.13;
      const impactoPasso = Math.abs(Math.sin(t * 15));
      bobY = -impactoPasso * 12;
      sy = 0.96 + impactoPasso * 0.04;
    } else if (acao === 'andando') {
      inclinacao = 0.05;
      const impactoPasso = Math.abs(Math.sin(t * 10));
      bobY = -impactoPasso * 6;
      sy = 0.98 + impactoPasso * 0.02;
    } else if (acao === 'pulando') {
      const noAr = alturaDoChao > 8;
      inclinacao = noAr ? 0.10 : 0.0;
      sx = noAr ? 0.95 : 1.0;
      sy = noAr ? 1.06 : 1.0;
    } else {
      sy = 1.0 + Math.sin(t * 3.2) * 0.012;
    }

    const imgSprite = carregarImagem(sprite || `${tipo}.png`);
    if (imgSprite) {
      ctx.save();
      ctx.translate(x, y + bobY);
      ctx.rotate(inclinacao * dir);
      ctx.scale(esc * dir * sx, esc * sy);
      ctx.drawImage(imgSprite, -110, -160, 220, 320);
      ctx.restore();
      return;
    }

    const fatorPerfil = emMovimento ? 0.86 : 1.0;

    ctx.save();
    ctx.translate(x, y + bobY);
    ctx.rotate(inclinacao * dir);
    ctx.scale(esc * dir * sx, esc * sy);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';

    const velPasso = acao === 'correndo' ? 15 : (acao === 'andando' ? 10 : 0);
    const ampPasso = acao === 'correndo' ? 0.65 : (acao === 'andando' ? 0.40 : 0);
    const passo = (acao === 'pulando' && alturaDoChao > 8) ? 0.58 : Math.sin(t * velPasso) * ampPasso;

    // Pernas
    ctx.save(); ctx.translate(-16 * fatorPerfil, 122); ctx.rotate(-passo);
    ctx.fillStyle = obterTextura('tecido', ficha.calca, '#000');
    ctx.beginPath(); ctx.roundRect(-16, 0, 32, 72, 10); ctx.fill(); ctx.stroke(); ctx.restore();

    ctx.save(); ctx.translate(16 * fatorPerfil, 122); ctx.rotate(passo);
    ctx.fillStyle = obterTextura('tecido', ficha.calca, '#000');
    ctx.beginPath(); ctx.roundRect(-16, 0, 32, 72, 10); ctx.fill(); ctx.stroke(); ctx.restore();

    // Braco traseiro
    ctx.save(); ctx.translate(-48 * fatorPerfil, 34); ctx.rotate(passo * 0.9);
    ctx.fillStyle = ficha.camisa; ctx.beginPath(); ctx.roundRect(-14, 0, 28, 78, 10); ctx.fill(); ctx.stroke(); ctx.restore();

    // Tronco
    const wTronco = 108 * fatorPerfil;
    ctx.fillStyle = ficha.camisa;
    ctx.beginPath(); ctx.roundRect(-wTronco / 2, 28, wTronco, 102, 14); ctx.fill();
    const sombraTronco = ctx.createLinearGradient(-wTronco / 2, 28, wTronco / 2, 130);
    sombraTronco.addColorStop(0, 'rgba(255,255,255,0.18)');
    sombraTronco.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = sombraTronco; ctx.fill(); ctx.stroke();

    // Cabeca
    const wCab = 132 * fatorPerfil;
    ctx.save();
    ctx.rotate(-inclinacao * 0.30);
    ctx.fillStyle = ficha.cabeca;
    ctx.beginPath(); ctx.roundRect(-wCab / 2, -106, wCab, 130, 18); ctx.fill();

    const corLuz = cenario === 'floresta' ? 'rgba(147, 197, 253, 0.35)' : (cenario === 'lava' ? 'rgba(251, 146, 60, 0.35)' : 'rgba(255, 255, 255, 0.30)');
    ctx.fillStyle = corLuz;
    ctx.beginPath(); ctx.roundRect(-wCab / 2 + 6, -100, wCab - 12, 20, 10); ctx.fill();
    ctx.stroke();

    // Acessorios
    ctx.fillStyle = ficha.cabelo;
    if (ficha.acessorio === 'orelhas_lobo') {
      ctx.beginPath(); ctx.moveTo(-wCab * 0.44, -102); ctx.lineTo(-wCab * 0.30, -152); ctx.lineTo(-wCab * 0.12, -106); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wCab * 0.12, -106); ctx.lineTo(wCab * 0.30, -152); ctx.lineTo(wCab * 0.44, -102); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'coque_oculos') {
      ctx.beginPath(); ctx.arc(-10, -124, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-wCab / 2 - 4, -112, wCab + 8, 34, 14); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'bone') {
      ctx.beginPath(); ctx.roundRect(-wCab / 2 - 2, -114, wCab + 4, 35, 12); ctx.fill(); ctx.stroke();
      ctx.fillRect(0, -94, wCab * 0.68, 15); ctx.strokeRect(0, -94, wCab * 0.68, 15);
    } else if (ficha.acessorio === 'chapeu') {
      ctx.fillRect(-wCab * 0.62, -104, wCab * 1.24, 16); ctx.strokeRect(-wCab * 0.62, -104, wCab * 1.24, 16);
      ctx.beginPath(); ctx.roundRect(-wCab * 0.38, -138, wCab * 0.76, 36, 10); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'faixa') {
      ctx.fillRect(-wCab / 2 - 2, -94, wCab + 4, 22); ctx.strokeRect(-wCab / 2 - 2, -94, wCab + 4, 22);
    } else {
      ctx.beginPath(); ctx.roundRect(-wCab / 2 - 2, -112, wCab + 4, 32, 14); ctx.fill(); ctx.stroke();
    }

    // Olhos
    const piscando = (frame % 88) < 3;
    const ox1 = -10 * fatorPerfil, ox2 = 28 * fatorPerfil;
    if (piscando) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(ox1 - 12, -46, 22, 6); ctx.fillRect(ox2 - 12, -46, 22, 6);
    } else {
      const r = expressao === 'choque' ? 14 : 10;
      if (ficha.olhoBrilho) {
        ctx.save(); ctx.shadowColor = ficha.olhoBrilho; ctx.shadowBlur = 16; ctx.fillStyle = ficha.olhoBrilho;
        ctx.beginPath(); ctx.arc(ox1, -44, r + 2, 0, Math.PI * 2); ctx.arc(ox2, -44, r + 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.arc(ox1, -44, r, 0, Math.PI * 2); ctx.arc(ox2, -44, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(ox1 + 3, -47, 4, 0, Math.PI * 2); ctx.arc(ox2 + 3, -47, 4, 0, Math.PI * 2); ctx.fill();
    }

    // Sobrancelhas
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    ctx.beginPath();
    if (expressao === 'bravo') {
      ctx.moveTo(ox1 - 14, -72); ctx.lineTo(ox1 + 14, -60); ctx.moveTo(ox2 + 14, -72); ctx.lineTo(ox2 - 14, -60);
    } else if (expressao === 'choque') {
      ctx.moveTo(ox1 - 14, -76); ctx.lineTo(ox1 + 12, -70); ctx.moveTo(ox2 + 14, -76); ctx.lineTo(ox2 - 12, -70);
    } else {
      ctx.moveTo(ox1 - 14, -68); ctx.lineTo(ox1 + 14, -72); ctx.moveTo(ox2 + 14, -68); ctx.lineTo(ox2 - 14, -72);
    }
    ctx.stroke();

    // Boca: SO abre quando o proprio personagem fala (personagemFalando === true), nunca durante narracao!
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    if (personagemFalando && Math.sin(t * 20) > -0.2) {
      ctx.ellipse(10 * fatorPerfil, -8, 16 * fatorPerfil, 10 + Math.abs(Math.sin(t * 20)) * 12, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (expressao === 'choque') {
      ctx.arc(10 * fatorPerfil, -6, 13, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (expressao === 'bravo') {
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
      ctx.moveTo(-4 * fatorPerfil, -6); ctx.lineTo(24 * fatorPerfil, -12);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
      ctx.arc(10 * fatorPerfil, -15, 17, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    if (expressao === 'choque') {
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-wCab * 0.38, -75); ctx.quadraticCurveTo(-wCab * 0.48, -50, -wCab * 0.38, -44); ctx.quadraticCurveTo(-wCab * 0.28, -50, -wCab * 0.38, -75); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Braco dianteiro
    ctx.save(); ctx.translate(44 * fatorPerfil, 40); ctx.rotate(-passo * 0.9);
    ctx.fillStyle = ficha.camisa; ctx.beginPath(); ctx.roundRect(-13, 0, 26, 74, 10); ctx.fill(); ctx.stroke(); ctx.restore();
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
    ctx.fillText(`FASE ${hud.fase || 1}  •  $${moedas}`, W * 0.90, H * 0.090);
    ctx.restore();
  }

  function desenharLinhasVelocidade(W, H, t) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const y = H * (0.12 + i * 0.09);
      const len = 45 + ((i * 29) % 55);
      const x = W - ((t * 950 + i * 170) % (W + 120));
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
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
    const ts = window.TIMESTAMPS || { duracao_total: 30, palavras: [], blocos_meta: [] };
    const palavras = ts.palavras || [];
    const metas = ts.blocos_meta || [];

    const atual = palavras.find(p => t >= p.start && t <= p.end);
    const ultima = palavras.filter(p => p.start <= t).pop();
    const idxBloco = atual ? atual.bloco : (ultima ? ultima.bloco : 0);
    const meta = metas[idxBloco] || {};

    const palsBloco = palavras.filter(p => p.bloco === idxBloco);
    const iniB = palsBloco.length ? palsBloco[0].start : 0;
    const fimB = palsBloco.length ? palsBloco[palsBloco.length - 1].end : ts.duracao_total;
    const progB = clamp((t - iniB) / Math.max(0.2, fimB - iniB), 0, 1);

    let punch = 1.0;
    if (atual && atual.destaque) {
      punch = 1.0 + 0.11 * Math.exp(-(t - atual.start) * 9);
    }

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

    const emClose = camZoom > 1.4;
    const acaoAtor = resolverAcaoNoMomento(meta.acao || 'parado', progB, emClose);
    const acaoRival = resolverAcaoNoMomento(meta.acao_rival || meta.acao || 'parado', progB, emClose);

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(camZoom * punch, camZoom * punch);
    ctx.translate(-camX, -camY);

    const cenarioAtual = meta.cenario || 'jogo_dia';
    const velScroll = (acaoAtor === 'correndo' || acaoAtor === 'pulando') ? 400 : (acaoAtor === 'andando' ? 180 : 0);
    desenharCenario(W, H, cenarioAtual, t * velScroll, t);

    const chaoY = H * 0.54;
    // Pulo em arco unico (sobe e aterriza uma unica vez no bloco, sem ficar quicando infinito)
    let saltoY = 0;
    if (acaoAtor === 'pulando') {
      const janelaPulo = clamp((progB - 0.15) / 0.55, 0, 1);
      saltoY = Math.sin(janelaPulo * Math.PI) * (H * 0.21);
    }

    if (meta.rival) {
      desenharAtor({
        tipo: meta.rival,
        x: W * 0.30,
        y: chaoY,
        chaoY,
        escala: s * 0.94,
        acao: acaoRival,
        personagemFalando: false,
        expressao: meta.expressao_rival || 'bravo',
        cenario: cenarioAtual,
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
      acao: acaoAtor,
      personagemFalando: Boolean(meta.personagem_fala && atual),
      expressao: meta.expressao || 'normal',
      cenario: cenarioAtual,
      frame, t
    });

    desenharPrimeiroPlano(W, H, cenarioAtual, t * velScroll);
    ctx.restore();

    if (acaoAtor === 'correndo') desenharLinhasVelocidade(W, H, t);
    desenharHUD(W, H, meta.hud || null, t);

    const vin = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.35, W * 0.5, H * 0.5, H * 0.72);
    vin.addColorStop(0, 'rgba(0,0,0,0)');
    vin.addColorStop(1, 'rgba(0,0,0,0.40)');
    ctx.fillStyle = vin; ctx.fillRect(0, 0, W, H);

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
      try {
        const rEl = await fetch('../../assets/elenco.json');
        if (rEl.ok) window.ELENCO = await rEl.json();
      } catch (e) {}

      try {
        const rTs = await fetch('timestamps.json');
        if (rTs.ok) window.TIMESTAMPS = await rTs.json();
        else throw new Error('sem timestamps');
      } catch (e) {
        try {
          const rRot = await fetch('roteiro.json');
          if (rRot.ok) {
            const rot = await rRot.json();
            const palavras = [];
            let cursor = 0;
            rot.blocos.forEach((b, idx) => {
              b.fala.split(' ').forEach(tok => {
                const dur = Math.max(0.22, tok.length * 0.055);
                palavras.push({
                  bloco: idx, word: tok, start: cursor, end: cursor + dur,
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
          if (!audio.paused && !isNaN(audio.currentTime)) f = Math.floor(audio.currentTime * 60);
          else f = (f + 1) % Math.round(dur * 60);
          window.renderFrame(f, 60);
          if (lbl) lbl.textContent = (f / 60).toFixed(1) + 's';
          if (f >= Math.round(dur * 60) - 2) { f = 0; audio.currentTime = 0; }
        }
      }, 1000 / 60);
    })();
  }
})();