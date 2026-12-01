(function () {
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  const cacheImagens = {};

  const ELENCO_PADRAO = {
  "luffy":   { "nome": "Luffy",   "escalaBase": 1.00, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#dc2626", "calca": "#2563eb", "cabelo": "#111827", "acessorio": "chapeu_palha", "estiloRoupa": "regata_botoes", "detalheRosto": "cicatriz_luffy", "cicatrizPeito": true },
  "zoro":    { "nome": "Zoro",    "escalaBase": 1.04, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#15803d", "calca": "#14532d", "cabelo": "#22c55e", "acessorio": "cabelo_espetado", "estiloRoupa": "zoro_haramaki", "detalheRosto": "cicatriz_zoro" },
  "chopper": { "nome": "Chopper", "escalaBase": 1.00, "estiloCorpo": "chibi", "pele": "#d97706", "cabeca": "#d97706", "camisa": "#f472b6", "calca": "#92400e", "cabelo": "#ec4899", "acessorio": "cartola_rena", "estiloRoupa": "mochila_azul", "detalheRosto": "nariz_azul" },
  "naruto":  { "nome": "Naruto",  "escalaBase": 1.00, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#f97316", "calca": "#ea580c", "cabelo": "#facc15", "acessorio": "bandana_loira", "estiloRoupa": "jaqueta_ninja", "detalheRosto": "bigodes_raposa" },
  "sasuke":  { "nome": "Sasuke",  "escalaBase": 1.00, "pele": "#fde6d8", "cabeca": "#fde6d8", "camisa": "#1e3a8a", "calca": "#e2e8f0", "cabelo": "#0f172a", "acessorio": "cabelo_sasuke", "estiloRoupa": "faixa_roxa" },
  "goku":    { "nome": "Goku",    "escalaBase": 1.05, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#ea580c", "calca": "#ea580c", "cabelo": "#0f172a", "acessorio": "cabelo_goku", "estiloRoupa": "kimono_azul" },
  "vegeta":  { "nome": "Vegeta",  "escalaBase": 0.97, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#1d4ed8", "calca": "#1e3a8a", "cabelo": "#0f172a", "acessorio": "cabelo_vegeta", "estiloRoupa": "armadura_saiyajin" },
  "tanjiro": { "nome": "Tanjiro", "escalaBase": 0.98, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#10b981", "calca": "#0f172a", "cabelo": "#7f1d1d", "acessorio": "cabelo_espetado", "detalheRosto": "marca_testa", "padraoRoupa": "quadriculado" },
  "nezuko":  { "nome": "Nezuko",  "escalaBase": 0.88, "pele": "#fde6d8", "cabeca": "#fde6d8", "camisa": "#f472b6", "calca": "#3f2e21", "cabelo": "#0f172a", "acessorio": "cabelo_longo", "detalheRosto": "bambu" },
  "gojo":    { "nome": "Gojo",    "escalaBase": 1.08, "pele": "#fde6d8", "cabeca": "#fde6d8", "camisa": "#1e293b", "calca": "#0f172a", "cabelo": "#f8fafc", "acessorio": "cabelo_gojo", "detalheRosto": "venda_preta" },
  "saitama": { "nome": "Saitama", "escalaBase": 1.03, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#facc15", "calca": "#facc15", "cabelo": "#f8fafc", "acessorio": "careca_capa", "estiloRoupa": "cinto_heroi" },
  "deku":    { "nome": "Deku",    "escalaBase": 0.96, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#065f46", "calca": "#064e3b", "cabelo": "#15803d", "acessorio": "cabelo_espetado", "estiloRoupa": "cinto_heroi", "detalheRosto": "sardas" },
  "mae":     { "nome": "Mae",     "escalaBase": 1.04, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#14b8a6", "calca": "#4c1d95", "cabelo": "#78350f", "acessorio": "coque_oculos" },
  "avo":     { "nome": "Avo",     "escalaBase": 0.98, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#c084fc", "calca": "#581c87", "cabelo": "#e2e8f0", "acessorio": "coque_oculos" },
  "lobo":    { "nome": "Lobo",    "escalaBase": 1.05, "pele": "#94a3b8", "cabeca": "#94a3b8", "camisa": "#475569", "calca": "#334155", "cabelo": "#64748b", "acessorio": "orelhas_lobo", "olhoBrilho": "#facc15" },
  "cacador": { "nome": "Cacador", "escalaBase": 1.12, "pele": "#fdba74", "cabeca": "#fdba74", "camisa": "#991b1b", "calca": "#1c1917", "cabelo": "#451a03", "acessorio": "chapeu" },
  "rival":   { "nome": "Zoro",    "escalaBase": 1.04, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#15803d", "calca": "#14532d", "cabelo": "#22c55e", "acessorio": "cabelo_espetado", "estiloRoupa": "zoro_haramaki", "detalheRosto": "cicatriz_zoro" },
  "bento":   { "nome": "Luffy",   "escalaBase": 1.00, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#dc2626", "calca": "#2563eb", "cabelo": "#111827", "acessorio": "chapeu_palha", "estiloRoupa": "regata_botoes", "detalheRosto": "cicatriz_luffy", "cicatrizPeito": true }
};
  window.ELENCO = ELENCO_PADRAO;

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

  function desenharNuvemFofa(x, y, s, lw) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(-28, 8, 22, 0, Math.PI * 2);
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.arc(30, 8, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); ctx.roundRect(-42, 4, 86, 24, 12); ctx.fill();
    ctx.restore();
  }

  function desenharCenario(W, H, tipo, scrollX, t, s) {
    const imgBg = carregarImagem(`${tipo}.png`);
    if (imgBg) { ctx.drawImage(imgBg, 0, 0, W, H); return; }

    const lw = 2.8 * s;
    ctx.lineWidth = lw;
    ctx.strokeStyle = '#1e293b';

    if (tipo === 'sala' || tipo === 'sala_noite' || tipo === 'cozinha') {
      const noite = tipo === 'sala_noite';
      ctx.fillStyle = noite ? '#1e1b4b' : (tipo === 'sala' ? '#6d5dfc' : '#fef3c7');
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = noite ? 'rgba(255,255,255,0.03)' : (tipo === 'sala' ? 'rgba(255,255,255,0.07)' : 'rgba(245,158,11,0.08)');
      const wListra = W / 8;
      for (let i = 0; i < 8; i += 2) ctx.fillRect(i * wListra, 0, wListra, H * 0.72);

      // Prateleira com trofeu e cubos
      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.roundRect(W * 0.08, H * 0.25, W * 0.30, 14 * s, 5 * s); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.roundRect(W * 0.22, H * 0.19, 30 * s, 36 * s, 5 * s); ctx.fill(); ctx.stroke();

      // Janela (ceu dia ou lua e estrelas a noite)
      ctx.fillStyle = noite ? '#090d16' : '#bae6fd';
      ctx.beginPath(); ctx.roundRect(W * 0.58, H * 0.14, W * 0.32, H * 0.22, 8 * s); ctx.fill(); ctx.stroke();
      if (noite) {
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(W * 0.79, H * 0.21, 14 * s, 0, Math.PI * 2); ctx.fill();
      }
      ctx.beginPath(); ctx.moveTo(W * 0.74, H * 0.14); ctx.lineTo(W * 0.74, H * 0.36); ctx.stroke();

      // Chao e tapete
      ctx.fillStyle = noite ? '#312e81' : (tipo === 'sala' ? '#a855f7' : '#cbd5e1');
      ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();
      ctx.fillStyle = noite ? '#0f766e' : (tipo === 'sala' ? '#34d399' : '#38bdf8');
      ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.82, W * 0.40, H * 0.07, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (tipo === 'lava' || tipo === 'torre') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#312e81'); g.addColorStop(0.65, '#991b1b'); g.addColorStop(1, '#f97316');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, H * 0.68, W * 0.56, H * 0.32); ctx.strokeRect(-4, H * 0.68, W * 0.56 + 4, H * 0.34);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(W * 0.56, H * 0.72, W * 0.44, H * 0.28);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(W * 0.56, H * 0.72, W * 0.44, 12 * s);

    } else if (tipo === 'porto') {
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.65);
      g.addColorStop(0, '#0ea5e9'); g.addColorStop(1, '#bae6fd');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let c = 0; c < 3; c++) {
        const cx = ((c * 240 - scrollX * 0.2) % (W + 220) + (W + 220)) % (W + 220) - 110;
        desenharNuvemFofa(cx, H * (0.14 + (c % 2) * 0.08), s, lw);
      }
      ctx.fillStyle = '#0284c7'; ctx.fillRect(0, H * 0.50, W, H * 0.22);
      ctx.fillStyle = '#b45309'; ctx.fillRect(0, H * 0.70, W, H * 0.30);
      ctx.beginPath(); ctx.moveTo(0, H * 0.70); ctx.lineTo(W, H * 0.70); ctx.stroke();

    } else if (tipo === 'vila') {
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      g.addColorStop(0, '#38bdf8'); g.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      desenharNuvemFofa(W * 0.25, H * 0.14, s, lw);
      desenharNuvemFofa(W * 0.76, H * 0.19, s * 0.9, lw);
      const casas = [
        { x: W * 0.04, w: W * 0.28, h: H * 0.30, parede: '#fef3c7', telhado: '#ef4444' },
        { x: W * 0.36, w: W * 0.30, h: H * 0.36, parede: '#e0e7ff', telhado: '#2563eb' },
        { x: W * 0.70, w: W * 0.26, h: H * 0.28, parede: '#dcfce7', telhado: '#d97706' }
      ];
      casas.forEach(cs => {
        const yBase = H * 0.72;
        ctx.fillStyle = cs.parede; ctx.fillRect(cs.x, yBase - cs.h, cs.w, cs.h); ctx.strokeRect(cs.x, yBase - cs.h, cs.w, cs.h);
        ctx.fillStyle = cs.telhado;
        ctx.beginPath(); ctx.moveTo(cs.x - 10, yBase - cs.h); ctx.lineTo(cs.x + cs.w * 0.5, yBase - cs.h - 46 * s); ctx.lineTo(cs.x + cs.w + 10, yBase - cs.h); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();

    } else if (tipo === 'dojo') {
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(W * 0.04, 0, 32 * s, H * 0.72); ctx.strokeRect(W * 0.04, 0, 32 * s, H * 0.72);
      ctx.fillRect(W * 0.90, 0, 32 * s, H * 0.72); ctx.strokeRect(W * 0.90, 0, 32 * s, H * 0.72);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(W * 0.22, H * 0.18, W * 0.56, H * 0.54); ctx.strokeRect(W * 0.22, H * 0.18, W * 0.56, H * 0.54);
      ctx.fillStyle = '#84cc16'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();

    } else {
      // Cenario Obby / Parkour colorido (igual referencia)
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#38bdf8'); g.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let c = 0; c < 3; c++) {
        const cx = ((c * 240 - scrollX * 0.2) % (W + 220) + (W + 220)) % (W + 220) - 110;
        desenharNuvemFofa(cx, H * (0.14 + c * 0.07), s, lw);
      }
      const coresBlocos = ['#facc15', '#4ade80', '#f472b6', '#60a5fa'];
      for (let b = 0; b < 4; b++) {
        const bx = ((b * 185 - scrollX * 0.85) % (W + 180) + (W + 180)) % (W + 180) - 90;
        const by = H * (0.58 - (b % 2) * 0.06);
        ctx.fillStyle = coresBlocos[b];
        ctx.beginPath(); ctx.roundRect(bx, by, 100 * s, 80 * s, 14 * s); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#22c55e'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();
    }
  }

  function calcularPoseEsqueleto(acao, t, progB, alturaDoChao, borracha, expressao, ehChibi, prop) {
    const pose = {
      quadrilY: 0, colunaAng: 0, pescocoAng: 0, esticaPescoco: 0, esticaBraco: 0,
      ombroE: 0.10, cotoveloE: 0.12, ombroD: -0.10, cotoveloD: 0.12,
      coxaE: 0, joelhoE: 0, coxaD: 0, joelhoD: 0, sx: 1.0, sy: 1.0
    };

    const modoBorracha = borracha || acao === 'bofetada' || acao === 'queda';
    if (modoBorracha) {
      const ciclo = Math.sin(t * 15) * Math.exp(-((t % 1.8) * 1.9));
      pose.esticaPescoco = ehChibi ? 0 : Math.abs(ciclo) * 85;
      pose.pescocoAng = ciclo * 0.40;
      pose.colunaAng = -ciclo * 0.16;
      pose.ombroE = -0.8 + ciclo * 0.5; pose.cotoveloE = 0.6;
      pose.ombroD = 0.8 - ciclo * 0.5;  pose.cotoveloD = 0.6;
      pose.sx = 1.0 - Math.abs(ciclo) * 0.10;
      pose.sy = 1.0 + Math.abs(ciclo) * 0.14;
      return pose;
    }

    if (acao === 'correndo') {
      const c = t * 14, s1 = Math.sin(c), s2 = Math.sin(c + Math.PI);
      pose.quadrilY = -Math.abs(Math.cos(c)) * 10;
      pose.colunaAng = 0.13;
      pose.coxaE = s1 * 0.60; pose.joelhoE = Math.max(0, -s1) * 0.80 + 0.12;
      pose.coxaD = s2 * 0.60; pose.joelhoD = Math.max(0, -s2) * 0.80 + 0.12;
      pose.ombroE = s2 * 0.65; pose.cotoveloE = 0.65;
      pose.ombroD = s1 * 0.65; pose.cotoveloD = 0.65;
    } else if (acao === 'andando') {
      const c = t * 9, s1 = Math.sin(c), s2 = Math.sin(c + Math.PI);
      pose.quadrilY = -Math.abs(Math.cos(c)) * 5;
      pose.colunaAng = 0.05;
      pose.coxaE = s1 * 0.35; pose.joelhoE = Math.max(0, -s1) * 0.40 + 0.05;
      pose.coxaD = s2 * 0.35; pose.joelhoD = Math.max(0, -s2) * 0.40 + 0.05;
      pose.ombroE = s2 * 0.30; pose.cotoveloE = 0.25;
      pose.ombroD = s1 * 0.30; pose.cotoveloD = 0.25;
    } else {
      const resp = Math.sin(t * 3.4);
      pose.quadrilY = resp * 2;
      pose.ombroE = 0.08 + resp * 0.04; pose.cotoveloE = 0.15;
      pose.ombroD = -0.08 - resp * 0.04; pose.cotoveloD = 0.15;
    }

    // Props na mao (celular ou telefone na orelha)
    if (prop === 'telefone') {
      pose.ombroD = -1.35; pose.cotoveloD = 1.45; // Mao segura telefone encostado na orelha!
    } else if (prop === 'celular') {
      pose.ombroE = -0.65; pose.cotoveloE = 0.85;
      pose.ombroD = -0.75; pose.cotoveloD = 0.95;
    }

    return pose;
  }

  function desenharBracoArticulado(opts) {
    const { xOmbro, yOmbro, angOmbro, angCotovelo, corManga, corPele, ehRegata, ehChibi, propMao = null } = opts;
    const lenBraco = ehChibi ? 20 : 38;
    const lenAnte = ehChibi ? 18 : 36;
    const wOsso = ehChibi ? 18 : 23;

    ctx.save();
    ctx.translate(xOmbro, yOmbro);
    ctx.rotate(angOmbro);

    ctx.fillStyle = ehRegata ? corPele : corManga;
    ctx.beginPath(); ctx.roundRect(-wOsso / 2, -6, wOsso, lenBraco + 10, wOsso / 2); ctx.fill(); ctx.stroke();

    ctx.translate(0, lenBraco);
    ctx.rotate(-angCotovelo);
    ctx.fillStyle = ehRegata ? corPele : corManga;
    ctx.beginPath(); ctx.roundRect(-wOsso * 0.46, -4, wOsso * 0.92, lenAnte + 6, wOsso * 0.45); ctx.fill(); ctx.stroke();

    // Celular na mao
    if (propMao === 'celular' || propMao === 'telefone') {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.roundRect(-8, lenAnte - 2, 16, 28, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(-5, lenAnte + 2, 10, 20);
    }

    ctx.fillStyle = corPele;
    ctx.beginPath(); ctx.arc(0, lenAnte + 4, ehChibi ? 9 : 12.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function desenharPernaArticulada(opts) {
    const { xQuadril, yQuadril, angCoxa, angJoelho, corCalca, corPele, tipo, ehChibi } = opts;
    const lenCoxa = ehChibi ? 14 : 35;
    const lenCanela = ehChibi ? 14 : 34;
    const wPerna = ehChibi ? 22 : 29;

    ctx.save();
    ctx.translate(xQuadril, yQuadril);
    ctx.rotate(angCoxa);

    ctx.fillStyle = corCalca;
    ctx.beginPath(); ctx.roundRect(-wPerna / 2, -4, wPerna, lenCoxa + 8, 10); ctx.fill(); ctx.stroke();

    ctx.translate(0, lenCoxa);
    ctx.rotate(angJoelho);

    if (ehChibi) {
      ctx.fillStyle = corCalca;
      ctx.beginPath(); ctx.roundRect(-wPerna * 0.45, -2, wPerna * 0.9, lenCanela + 4, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.roundRect(-13, lenCanela - 2, 26, 11, 5); ctx.fill(); ctx.stroke();
    } else if (tipo === 'luffy') {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-wPerna * 0.48, -2, wPerna * 0.96, 8); ctx.strokeRect(-wPerna * 0.48, -2, wPerna * 0.96, 8);
      ctx.fillStyle = corPele;
      ctx.beginPath(); ctx.roundRect(-12, 6, 24, lenCanela - 4, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath(); ctx.roundRect(-16, lenCanela - 2, 36, 12, 6); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = corCalca;
      ctx.beginPath(); ctx.roundRect(-wPerna * 0.46, -2, wPerna * 0.92, lenCanela + 4, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.roundRect(-16, lenCanela - 2, 36, 13, 6); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function desenharAtor(opts) {
    const {
      tipo = 'luffy', sprite = null, x, y, chaoY, escala = 1, dir = 1,
      acao = 'parado', personagemFalando = false, expressao = 'normal',
      borracha = false, prop = null, coroa = false, luzTela = false, progB = 0, frame = 0, t = 0
    } = opts;

    const ficha = (window.ELENCO && window.ELENCO[tipo]) || ELENCO_PADRAO.luffy;
    const esc = escala * (ficha.escalaBase || 1);
    const corPele = ficha.pele || ficha.cabeca || '#f6c28b';
    const ehChibi = ficha.estiloCorpo === 'chibi';
    const ehRegata = ficha.estiloRoupa === 'regata_botoes';

    // Sombra oval no chao
    const alturaDoChao = Math.max(0, chaoY - y);
    const fatorSombra = clamp(1 - alturaDoChao / 320, 0.35, 1);
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.beginPath();
    ctx.ellipse(x, chaoY + 186 * esc, (ehChibi ? 54 : 68) * esc * fatorSombra, 15 * esc * fatorSombra, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const pose = calcularPoseEsqueleto(acao, t, progB, alturaDoChao, borracha, expressao, ehChibi, prop);

    const imgSprite = carregarImagem(sprite || `${tipo}.png`);
    if (imgSprite) {
      ctx.save();
      ctx.translate(x, y + pose.quadrilY);
      ctx.scale(esc * dir * pose.sx, esc * pose.sy);
      ctx.drawImage(imgSprite, -110, -160, 220, 320);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.translate(x, y + pose.quadrilY);
    if (ehChibi) ctx.translate(0, 82);
    ctx.scale(esc * dir * pose.sx, esc * pose.sy);
    ctx.strokeStyle = '#1e293b';
    // Linha fina e proporcional em qualquer resolucao (igual Vida de Bloco!)
    ctx.lineWidth = 2.8;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const yQuadril = ehChibi ? 72 : 118;

    desenharPernaArticulada({ xQuadril: -18, yQuadril, angCoxa: pose.coxaE, angJoelho: pose.joelhoE, corCalca: ficha.calca, corPele, tipo, ehChibi });
    desenharPernaArticulada({ xQuadril: 18,  yQuadril, angCoxa: pose.coxaD, angJoelho: pose.joelhoD, corCalca: ficha.calca, corPele, tipo, ehChibi });

    ctx.save();
    ctx.translate(0, yQuadril);
    ctx.rotate(pose.colunaAng);
    ctx.translate(0, -yQuadril);

    desenharBracoArticulado({
      xOmbro: ehChibi ? -38 : -56, yOmbro: ehChibi ? 32 : 38,
      angOmbro: pose.ombroE, angCotovelo: pose.cotoveloE,
      corManga: ficha.camisa, corPele, ehRegata, ehChibi
    });

    // Tronco
    const wT = ehChibi ? 72 : 104, hT = ehChibi ? 54 : 100, yT = ehChibi ? 24 : 26;
    ctx.fillStyle = ficha.camisa;
    ctx.beginPath(); ctx.roundRect(-wT / 2, yT, wT, hT, 18); ctx.fill(); ctx.stroke();

    if (ehRegata) {
      ctx.fillStyle = corPele;
      ctx.beginPath(); ctx.roundRect(-18, 28, 36, 96, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.28)'; ctx.lineWidth = 1.8; ctx.stroke();
      if (ficha.cicatrizPeito) {
        ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(-9, 44); ctx.lineTo(9, 64); ctx.moveTo(9, 44); ctx.lineTo(-9, 64); ctx.stroke();
      }
      ctx.fillStyle = '#facc15';
      [78, 94, 110].forEach(by => { ctx.beginPath(); ctx.arc(0, by, 4.5, 0, Math.PI * 2); ctx.fill(); });
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.8;
    }

    // Cabeca
    ctx.save();
    ctx.translate(0, 24);
    ctx.rotate(pose.pescocoAng);
    if (pose.esticaPescoco > 2) {
      ctx.fillStyle = corPele;
      ctx.beginPath(); ctx.roundRect(-16, -pose.esticaPescoco, 32, pose.esticaPescoco + 10, 8); ctx.fill(); ctx.stroke();
    }
    ctx.translate(0, -24 - pose.esticaPescoco);

    ctx.fillStyle = corPele;
    ctx.beginPath(); ctx.roundRect(-68, -108, 136, 132, 26); ctx.fill(); ctx.stroke();

    // Brilho azulado da tela do celular no rosto (cena 3 da manha)
    if (luzTela) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.26)';
      ctx.beginPath(); ctx.roundRect(-68, -108, 136, 132, 26); ctx.fill();
    }

    // Bochechas rosadas
    ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
    ctx.beginPath(); ctx.ellipse(-42, -22, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(42, -22, 12, 7, 0, 0, Math.PI * 2); ctx.fill();

    // Cabelos e Chapeu
    ctx.fillStyle = ficha.cabelo;
    if (ficha.acessorio === 'chapeu_palha') {
      ctx.beginPath();
      ctx.moveTo(-68, -76); ctx.lineTo(-72, -58); ctx.lineTo(-44, -68);
      ctx.lineTo(-18, -58); ctx.lineTo(0, -68); ctx.lineTo(22, -58);
      ctx.lineTo(48, -68); ctx.lineTo(72, -58); ctx.lineTo(68, -76);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(0, -94, 58, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-58, -105, 116, 12); ctx.strokeRect(-58, -105, 116, 12);
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.roundRect(-92, -96, 184, 14, 7); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'coque_oculos') {
      ctx.beginPath(); ctx.arc(-44, -120, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-70, -112, 140, 34, 16); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.roundRect(-70, -112, 140, 34, 16); ctx.fill(); ctx.stroke();
    }

    // Coroa dourada de jogadora famosa
    if (coroa) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-34, -116); ctx.lineTo(-38, -148); ctx.lineTo(-16, -132);
      ctx.lineTo(0, -154); ctx.lineTo(16, -132); ctx.lineTo(38, -148); ctx.lineTo(34, -116);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Olhos (Feicoes de anime para o Luffy!)
    const piscando = (frame % 90) < 3;
    const ox1 = -26, ox2 = 26, oy = -42;
    if (expressao === 'dor' || pose.esticaPescoco > 5) {
      ctx.beginPath();
      ctx.moveTo(ox1 - 12, oy - 10); ctx.lineTo(ox1 + 8, oy); ctx.lineTo(ox1 - 12, oy + 10);
      ctx.moveTo(ox2 + 12, oy - 10); ctx.lineTo(ox2 - 8, oy); ctx.lineTo(ox2 + 12, oy + 10);
      ctx.stroke();
    } else if (expressao === 'estrelas') {
      [ox1, ox2].forEach(ox => {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ox, oy, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(ox, oy, 10, 0, Math.PI * 2); ctx.fill();
      });
    } else if (expressao === 'sono') {
      ctx.beginPath();
      ctx.arc(ox1, oy + 4, 13, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.arc(ox2, oy + 4, 13, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else if (piscando) {
      ctx.fillStyle = '#1e293b'; ctx.fillRect(ox1 - 12, oy - 2, 24, 3.5); ctx.fillRect(ox2 - 12, oy - 2, 24, 3.5);
    } else {
      const rOlho = expressao === 'choque' ? 19 : 16;
      [ox1, ox2].forEach(ox => {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ox, oy, rOlho, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(ox + 2, oy, rOlho * 0.50, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ox + 5, oy - 4, 3.5, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Cicatriz de 2 pontos abaixo do olho do Luffy
    if (ficha.detalheRosto === 'cicatriz_luffy') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(ox2 - 9, oy + 20); ctx.lineTo(ox2 + 11, oy + 22);
      ctx.moveTo(ox2 - 3, oy + 17); ctx.lineTo(ox2 - 3, oy + 24);
      ctx.moveTo(ox2 + 5, oy + 18); ctx.lineTo(ox2 + 5, oy + 25);
      ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.8;
    }

    // Sobrancelhas
    ctx.beginPath();
    if (expressao === 'bravo') {
      ctx.moveTo(ox1 - 14, oy - 24); ctx.lineTo(ox1 + 12, oy - 15);
      ctx.moveTo(ox2 + 14, oy - 24); ctx.lineTo(ox2 - 12, oy - 15);
    } else if (tipo === 'luffy') {
      // Sobrancelha baixa e confiante estilo anime One Piece
      ctx.moveTo(ox1 - 14, oy - 20); ctx.lineTo(ox1 + 13, oy - 17);
      ctx.moveTo(ox2 + 14, oy - 20); ctx.lineTo(ox2 - 13, oy - 17);
    } else {
      ctx.moveTo(ox1 - 12, oy - 22); ctx.lineTo(ox1 + 12, oy - 25);
      ctx.moveTo(ox2 + 12, oy - 22); ctx.lineTo(ox2 - 12, oy - 25);
    }
    ctx.stroke();

    // BOCA: Sorrisao largo de dentes do anime para o Luffy!
    if (personagemFalando) {
      ctx.fillStyle = '#450a0a';
      ctx.beginPath(); ctx.roundRect(-20, -10, 40, 26, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath(); ctx.ellipse(0, 9, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    } else if (tipo === 'luffy' && expressao !== 'choque' && expressao !== 'dor' && expressao !== 'sono') {
      // Sorrisao classico do Luffy (arco largo com grade de dentes brancos)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-34, -12);
      ctx.quadraticCurveTo(0, -4, 34, -12);
      ctx.quadraticCurveTo(28, 16, 0, 16);
      ctx.quadraticCurveTo(-28, 16, -34, -12);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Linha horizontal e vertical dos dentes do sorrisao
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-28, 1); ctx.quadraticCurveTo(0, 5, 28, 1);
      ctx.moveTo(-12, -8); ctx.lineTo(-10, 14);
      ctx.moveTo(0, -7);   ctx.lineTo(0, 15);
      ctx.moveTo(12, -8);  ctx.lineTo(10, 14);
      ctx.stroke();
      ctx.lineWidth = 2.8;
    } else if (expressao === 'choque' || expressao === 'estrelas' || pose.esticaPescoco > 5) {
      ctx.fillStyle = '#450a0a'; ctx.beginPath(); ctx.roundRect(-18, -10, 36, 24, 11); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.ellipse(0, 8, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
    } else if (expressao === 'bravo') {
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-22, -8, 44, 18, 7); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-22, 1); ctx.lineTo(22, 1); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, -6, 17, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
    }

    if (expressao === 'chorando') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
      ctx.fillRect(ox1 - 10, oy + 12, 20, 48); ctx.fillRect(ox2 - 10, oy + 12, 20, 48);
    }
    ctx.restore();

    desenharBracoArticulado({
      xOmbro: ehChibi ? 38 : 56, yOmbro: ehChibi ? 32 : 38,
      angOmbro: pose.ombroD, angCotovelo: pose.cotoveloD,
      corManga: ficha.camisa, corPele, ehRegata, ehChibi,
      propMao: prop
    });

    ctx.restore();
    ctx.restore();
  }

  function desenharPOVMaos(W, H, t, s) {
    ctx.save();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.0 * s;
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.roundRect(W * 0.12, H * 0.28, W * 0.76, H * 0.36, 24 * s); ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(W * 0.16, H * 0.31, W * 0.68, H * 0.30);

    // Bonequinho pequeno pulando dentro da tela do celular
    ctx.fillStyle = '#facc15';
    ctx.fillRect(W * 0.28, H * 0.48, 48 * s, 48 * s); ctx.strokeRect(W * 0.28, H * 0.48, 48 * s, 48 * s);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(W * 0.42, H * 0.54, W * 0.42, H * 0.07);

    // Botao PULAR
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.roundRect(W * 0.58, H * 0.46, W * 0.22, H * 0.09, 12 * s); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.round(W * 0.032)}px system-ui, sans-serif`; ctx.textAlign = 'center';
    ctx.fillText('PULAR', W * 0.69, H * 0.515);

    const aperto = Math.sin(t * 16) * 8 * s;
    ctx.fillStyle = '#f6c28b';
    ctx.beginPath(); ctx.roundRect(W * 0.10, H * 0.48 + aperto, 42 * s, 150 * s, 21 * s); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(W * 0.80, H * 0.48 - aperto, 42 * s, 150 * s, 21 * s); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function desenharPlacaImpacto(W, H, texto, s) {
    if (!texto) return;
    ctx.save();
    ctx.translate(W * 0.5, H * 0.16);
    ctx.rotate(-0.02);
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.0 * s;
    ctx.beginPath(); ctx.roundRect(-W * 0.34, -30 * s, W * 0.68, 60 * s, 16 * s); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.font = `900 ${Math.round(W * 0.060)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 5 * s; ctx.strokeStyle = '#1e293b';
    ctx.strokeText(texto.toUpperCase(), 0, 12 * s);
    ctx.fillText(texto.toUpperCase(), 0, 12 * s);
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
    const ts = window.TIMESTAMPS || { duracao_total: 42, palavras: [], blocos_meta: [] };
    const palavras = ts.palavras || [];
    const metas = ts.blocos_meta || [];

    const idxAtual = palavras.findIndex(p => t >= p.start && t <= p.end);
    const atual = idxAtual >= 0 ? palavras[idxAtual] : null;
    const ultima = palavras.filter(p => p.start <= t).pop();
    const idxBloco = atual ? atual.bloco : (ultima ? ultima.bloco : 0);
    const meta = metas[idxBloco] || {};

    const palsBloco = palavras.filter(p => p.bloco === idxBloco);
    const iniB = palsBloco.length ? palsBloco[0].start : 0;
    const fimB = palsBloco.length ? palsBloco[palsBloco.length - 1].end : ts.duracao_total;
    const progB = clamp((t - iniB) / Math.max(0.2, fimB - iniB), 0, 1);

    // CORTES SECOS (Hard Cuts) iguais ao Vida de Bloco!
    const modoCam = meta.camera || 'plano_medio';
    let camZoom = 1.0, camX = W * 0.5, camY = H * 0.5;
    if (modoCam === 'close') {
      camZoom = 1.95; camY = H * 0.41;
      if (meta.rival) camX = W * 0.58;
    } else if (modoCam === 'close_rival') {
      camZoom = 1.95; camY = H * 0.41; camX = W * 0.28;
    } else {
      camZoom = 1.0; camY = H * 0.50;
    }

    const cenarioAtual = meta.cenario || 'sala';
    const atorPrincipal = meta.ator || 'luffy';

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    const acaoBruta = meta.acao || 'parado';
    const velScroll = (acaoBruta === 'correndo' || acaoBruta === 'pulando') ? 360 : 0;
    desenharCenario(W, H, cenarioAtual, t * velScroll, t, s);

    if (meta.pov_maos) {
      desenharPOVMaos(W, H, t, s);
    } else {
      const chaoY = H * 0.54;
      let saltoY = 0;
      if (acaoBruta.includes('pulando')) {
        saltoY = Math.sin(clamp((progB - 0.1) / 0.7, 0, 1) * Math.PI) * (H * 0.19);
      }

      if (meta.rival) {
        desenharAtor({
          tipo: meta.rival,
          x: W * 0.28, y: chaoY, chaoY,
          escala: s * (meta.escala_rival || 1.0),
          acao: meta.acao_rival || 'parado',
          personagemFalando: Boolean(meta.rival_fala && atual),
          expressao: meta.expressao_rival || 'normal',
          prop: meta.prop_rival || null,
          coroa: Boolean(meta.coroa_rival),
          luzTela: Boolean(meta.luz_tela_rival),
          progB, frame, t
        });
      }

      desenharAtor({
        tipo: atorPrincipal,
        sprite: meta.sprite || null,
        x: meta.rival ? W * 0.58 : W * 0.50,
        y: chaoY - saltoY, chaoY,
        escala: s * 1.0,
        acao: acaoBruta,
        borracha: Boolean(meta.borracha || acaoBruta === 'bofetada' || acaoBruta === 'queda'),
        personagemFalando: Boolean(meta.personagem_fala && atual),
        expressao: meta.expressao || 'normal',
        prop: meta.prop || null,
        coroa: Boolean(meta.coroa),
        luzTela: Boolean(meta.luz_tela),
        progB, frame, t
      });
    }

    ctx.restore();

    if (meta.placa) desenharPlacaImpacto(W, H, meta.placa, s);

    const refIdx = idxAtual >= 0 ? idxAtual : palavras.findIndex(p => p === ultima);
    if (refIdx >= 0 && (t - palavras[refIdx].start) < 1.3) {
      const grupoIni = Math.floor(refIdx / 3) * 3;
      const grupo = palavras.slice(grupoIni, grupoIni + 3);
      ctx.save();
      const yLeg = H * 0.76;
      const fontNormal = Math.round(W * 0.066);
      const fontDestaque = Math.round(W * 0.084);

      let larguraTotal = 0;
      const itens = grupo.map(p => {
        const ehAtiva = (p === palavras[refIdx]) && p.destaque;
        ctx.font = `900 ${ehAtiva ? fontDestaque : fontNormal}px system-ui, sans-serif`;
        const txt = p.word.toUpperCase();
        const w = ctx.measureText(txt + ' ').width;
        larguraTotal += w;
        return { txt, w, ehAtiva };
      });

      let cursorX = W * 0.5 - larguraTotal * 0.5;
      ctx.textAlign = 'left';
      itens.forEach(it => {
        ctx.font = `900 ${it.ehAtiva ? fontDestaque : fontNormal}px system-ui, sans-serif`;
        ctx.lineWidth = Math.max(5, W * 0.013);
        ctx.strokeStyle = '#1e293b';
        ctx.strokeText(it.txt, cursorX, yLeg);
        ctx.fillStyle = it.ehAtiva ? '#facc15' : '#ffffff';
        ctx.fillText(it.txt, cursorX, yLeg);
        cursorX += it.w;
      });
      ctx.restore();
    }
  };

  if (navigator.webdriver !== true) {
    (async function iniciarPreviewLocal() {
      try { const rEl = await fetch('../../assets/elenco.json'); if (rEl.ok) window.ELENCO = await rEl.json(); } catch (e) {}
      try {
        const rTs = await fetch('timestamps.json?v=' + Date.now());
        if (rTs.ok) window.TIMESTAMPS = await rTs.json(); else throw new Error();
      } catch (e) {
        try {
          const rRot = await fetch('roteiro.json?v=' + Date.now());
          if (rRot.ok) {
            const rot = await rRot.json();
            const palavras = []; let cursor = 0;
            rot.blocos.forEach((b, idx) => {
              b.fala.split(' ').forEach(tok => {
                const dur = Math.max(0.22, tok.length * 0.055);
                palavras.push({ bloco: idx, word: tok, start: cursor, end: cursor + dur, destaque: (b.destaques || []).includes(tok.replace(/[.,!?]/g, '').toUpperCase()) });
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

      const slider = document.createElement('input');
      slider.type = 'range'; slider.min = 0; slider.max = 1000; slider.value = 0;
      slider.style.cssText = 'width:130px;accent-color:#facc15;cursor:pointer;';
      const btnReload = document.createElement('button');
      btnReload.textContent = '↻';
      btnReload.title = 'Recarregar roteiro';
      btnReload.style.cssText = 'background:#334155;color:#fff;padding:4px 9px;';
      btnReload.onclick = () => location.reload();

      if (hud) {
        hud.style.display = 'flex';
        hud.insertBefore(slider, lbl);
        hud.appendChild(btnReload);
      }

      let tocando = true, f = 0;
      const getDur = () => (window.TIMESTAMPS && window.TIMESTAMPS.duracao_total) || 42;

      function alternarPlay() {
        tocando = !tocando;
        if (btn) btn.textContent = tocando ? 'Pausar' : 'Play';
        if (tocando) { audio.currentTime = f / 60; audio.play().catch(() => {}); }
        else { audio.pause(); }
      }

      if (btn) { btn.textContent = 'Pausar'; btn.onclick = alternarPlay; }

      slider.oninput = () => {
        const dur = getDur();
        f = Math.floor((slider.value / 1000) * dur * 60);
        if (!isNaN(audio.duration)) audio.currentTime = f / 60;
        window.renderFrame(f, 60);
        if (lbl) lbl.textContent = (f / 60).toFixed(1) + 's';
      };

      window.addEventListener('keydown', (e) => {
        if (e.code === 'Space') { e.preventDefault(); alternarPlay(); }
      });

      audio.play().catch(() => {});
      window.renderFrame(0, 60);

      setInterval(() => {
        if (tocando) {
          const dur = getDur();
          if (!audio.paused && !isNaN(audio.currentTime)) f = Math.floor(audio.currentTime * 60);
          else f = (f + 1) % Math.round(dur * 60);
          window.renderFrame(f, 60);
          if (lbl) lbl.textContent = (f / 60).toFixed(1) + 's';
          slider.value = Math.min(1000, Math.round((f / (dur * 60)) * 1000));
          if (f >= Math.round(dur * 60) - 2) { f = 0; audio.currentTime = 0; }
        }
      }, 1000 / 60);
    })();
  }
})();