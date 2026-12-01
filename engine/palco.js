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

  function desenharNuvemFofa(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-28, 8, 22, 0, Math.PI * 2);
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.arc(30, 8, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath(); ctx.roundRect(-42, 4, 86, 24, 12); ctx.fill();
    ctx.restore();
  }

  function desenharCenario(W, H, tipo, scrollX, t) {
    const imgBg = carregarImagem(`${tipo}.png`);
    if (imgBg) { ctx.drawImage(imgBg, 0, 0, W, H); return; }

    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#1e293b';

    if (tipo === 'porto' || tipo === 'jogo_dia') {
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.65);
      g.addColorStop(0, '#0ea5e9'); g.addColorStop(1, '#bae6fd');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
      ctx.beginPath(); ctx.arc(W * 0.82, H * 0.14, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(W * 0.82, H * 0.14, 32, 0, Math.PI * 2); ctx.fill();

      for (let c = 0; c < 3; c++) {
        const cx = ((c * 240 - scrollX * 0.2) % (W + 220) + (W + 220)) % (W + 220) - 110;
        desenharNuvemFofa(cx, H * (0.14 + (c % 2) * 0.08), 1.05);
      }

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(W * 0.05, H * 0.52); ctx.quadraticCurveTo(W * 0.24, H * 0.38, W * 0.42, H * 0.52); ctx.fill();

      const mar = ctx.createLinearGradient(0, H * 0.50, 0, H * 0.72);
      mar.addColorStop(0, '#0284c7'); mar.addColorStop(1, '#0369a1');
      ctx.fillStyle = mar; ctx.fillRect(0, H * 0.50, W, H * 0.22);

      ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2.5;
      for (let w = 0; w < 6; w++) {
        const wx = ((w * 140 - scrollX * 0.6 + Math.sin(t * 2 + w) * 18) % (W + 120) + (W + 120)) % (W + 120) - 60;
        const wy = H * (0.54 + (w % 3) * 0.05);
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 48, wy); ctx.stroke();
      }

      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
      ctx.fillStyle = '#78350f';
      ctx.fillRect(W * 0.84, H * 0.22, 14, H * 0.50); ctx.strokeRect(W * 0.84, H * 0.22, 14, H * 0.50);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.roundRect(W * 0.74, H * 0.30, W * 0.22, 26, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.roundRect(W * 0.85, H * 0.22, 46, 28, 4); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(W * 0.85 + 23, H * 0.22 + 13, 6, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#b45309'; ctx.fillRect(0, H * 0.70, W, H * 0.30);
      ctx.beginPath(); ctx.moveTo(0, H * 0.70); ctx.lineTo(W, H * 0.70); ctx.stroke();

      ctx.fillStyle = '#d97706';
      const stepT = 76;
      for (let tx = -(scrollX % stepT); tx < W; tx += stepT) {
        ctx.fillRect(tx + 3, H * 0.70, stepT - 6, 26); ctx.strokeRect(tx + 3, H * 0.70, stepT - 6, 26);
      }

      [W * 0.10, W * 0.90].forEach(px => {
        ctx.fillStyle = '#78350f';
        ctx.beginPath(); ctx.roundRect(px - 14, H * 0.62, 28, 56, 6); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.roundRect(W * 0.08, H * 0.61, 46, 56, 10); ctx.fill(); ctx.stroke();

    } else if (tipo === 'vila') {
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.72);
      g.addColorStop(0, '#38bdf8'); g.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      desenharNuvemFofa(W * 0.25, H * 0.14, 1.0);
      desenharNuvemFofa(W * 0.76, H * 0.19, 0.9);

      const casas = [
        { x: W * 0.04, w: W * 0.28, h: H * 0.30, parede: '#fef3c7', telhado: '#ef4444' },
        { x: W * 0.36, w: W * 0.30, h: H * 0.36, parede: '#e0e7ff', telhado: '#2563eb' },
        { x: W * 0.70, w: W * 0.26, h: H * 0.28, parede: '#dcfce7', telhado: '#d97706' }
      ];
      casas.forEach(cs => {
        const yBase = H * 0.72;
        ctx.fillStyle = cs.parede;
        ctx.fillRect(cs.x, yBase - cs.h, cs.w, cs.h); ctx.strokeRect(cs.x, yBase - cs.h, cs.w, cs.h);
        ctx.fillStyle = cs.telhado;
        ctx.beginPath();
        ctx.moveTo(cs.x - 10, yBase - cs.h); ctx.lineTo(cs.x + cs.w * 0.5, yBase - cs.h - 46); ctx.lineTo(cs.x + cs.w + 10, yBase - cs.h);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(cs.x + cs.w * 0.32, yBase - cs.h * 0.65, cs.w * 0.36, 36);
        ctx.strokeRect(cs.x + cs.w * 0.32, yBase - cs.h * 0.65, cs.w * 0.36, 36);
      });

      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(0, H * 0.72, W, 18); ctx.strokeRect(0, H * 0.72, W, 18);

    } else if (tipo === 'dojo') {
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(W * 0.04, 0, 32, H * 0.72); ctx.strokeRect(W * 0.04, 0, 32, H * 0.72);
      ctx.fillRect(W * 0.90, 0, 32, H * 0.72); ctx.strokeRect(W * 0.90, 0, 32, H * 0.72);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(W * 0.22, H * 0.18, W * 0.56, H * 0.54); ctx.strokeRect(W * 0.22, H * 0.18, W * 0.56, H * 0.54);
      ctx.beginPath(); ctx.moveTo(W * 0.50, H * 0.18); ctx.lineTo(W * 0.50, H * 0.72); ctx.stroke();
      ctx.fillStyle = '#84cc16'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();

    } else if (tipo === 'sala' || tipo === 'cozinha') {
      ctx.fillStyle = tipo === 'sala' ? '#6d5dfc' : '#fef3c7';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = tipo === 'sala' ? 'rgba(255,255,255,0.06)' : 'rgba(245,158,11,0.07)';
      const wListra = W / 8;
      for (let i = 0; i < 8; i += 2) ctx.fillRect(i * wListra, 0, wListra, H * 0.72);

      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.roundRect(W * 0.08, H * 0.25, W * 0.30, 14, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.roundRect(W * 0.22, H * 0.19, 30, 36, 5); ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#bae6fd';
      ctx.beginPath(); ctx.roundRect(W * 0.58, H * 0.14, W * 0.32, H * 0.22, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W * 0.74, H * 0.14); ctx.lineTo(W * 0.74, H * 0.36); ctx.stroke();

      ctx.fillStyle = tipo === 'sala' ? '#a855f7' : '#cbd5e1';
      ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();
      ctx.fillStyle = tipo === 'sala' ? '#34d399' : '#38bdf8';
      ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.82, W * 0.40, H * 0.07, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (tipo === 'lava' || tipo === 'torre') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#312e81'); g.addColorStop(0.65, '#991b1b'); g.addColorStop(1, '#f97316');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, H * 0.68, W * 0.58, H * 0.32); ctx.strokeRect(-4, H * 0.68, W * 0.58 + 4, H * 0.34);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(W * 0.58, H * 0.72, W * 0.42, H * 0.28);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(W * 0.58, H * 0.72, W * 0.42, 12);

    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#090d16'); g.addColorStop(0.65, '#1e1b4b'); g.addColorStop(1, '#065f46');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(W * 0.78, H * 0.15, 40, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 5; i++) {
        const tx = ((i * 195 - scrollX * 0.5) % (W + 200) + (W + 200)) % (W + 200) - 100;
        ctx.fillStyle = '#047857';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.26); ctx.lineTo(tx - 68, H * 0.66); ctx.lineTo(tx + 68, H * 0.66); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#10b981'; ctx.fillRect(0, H * 0.72, W, H * 0.05);
      ctx.fillStyle = '#064e3b'; ctx.fillRect(0, H * 0.77, W, H * 0.23);
    }
  }

  // =========================================================================
  // MOTOR DE ESQUELETO ARTICULADO 2D (HIERARQUIA DE OSSOS E JUNTAS)
  // =========================================================================
  function calcularPoseEsqueleto(acao, t, progB, alturaDoChao, borracha, expressao, ehChibi) {
    const pose = {
      quadrilY: 0,
      colunaAng: 0,
      pescocoAng: 0,
      esticaPescoco: 0,
      esticaBraco: 0,
      ombroE: 0.10, cotoveloE: 0.12,
      ombroD: -0.10, cotoveloD: 0.12,
      coxaE: 0, joelhoE: 0,
      coxaD: 0, joelhoD: 0,
      sx: 1.0, sy: 1.0
    };

    const modoBorracha = borracha || acao === 'bofetada' || acao === 'queda';
    if (modoBorracha) {
      const ciclo = Math.sin(t * 15) * Math.exp(-((t % 1.8) * 1.9));
      pose.esticaPescoco = ehChibi ? 0 : Math.abs(ciclo) * 92;
      pose.pescocoAng = ciclo * 0.45;
      pose.colunaAng = -ciclo * 0.18;
      pose.ombroE = -0.8 + ciclo * 0.5;
      pose.cotoveloE = 0.6;
      pose.ombroD = 0.8 - ciclo * 0.5;
      pose.cotoveloD = 0.6;
      pose.sx = 1.0 - Math.abs(ciclo) * 0.12;
      pose.sy = 1.0 + Math.abs(ciclo) * 0.16;
      return pose;
    }

    if (acao === 'soco' || acao === 'atacando') {
      const pulso = Math.sin(clamp((progB - 0.1) / 0.6, 0, 1) * Math.PI);
      pose.colunaAng = 0.18 * pulso;
      pose.pescocoAng = -0.10 * pulso;
      pose.ombroD = -1.35 * pulso;
      pose.cotoveloD = 0.05;
      pose.esticaBraco = ehChibi ? 0 : pulso * 85; // Braco de borracha estica no soco!
      pose.ombroE = 0.55 * pulso;
      pose.cotoveloE = 0.85 * pulso;
      pose.coxaD = -0.25 * pulso;
      pose.joelhoD = 0.30 * pulso;
      pose.coxaE = 0.25 * pulso;
      return pose;
    }

    if (acao === 'correndo') {
      const c = t * 14;
      const s1 = Math.sin(c);
      const s2 = Math.sin(c + Math.PI);
      pose.quadrilY = -Math.abs(Math.cos(c)) * 11;
      pose.colunaAng = 0.14;
      pose.pescocoAng = -0.08 + Math.sin(c * 2) * 0.03;
      // Pernas com joelho dobrando de verdade na passada
      pose.coxaE = s1 * 0.62;
      pose.joelhoE = Math.max(0, -s1) * 0.85 + 0.12;
      pose.coxaD = s2 * 0.62;
      pose.joelhoD = Math.max(0, -s2) * 0.85 + 0.12;
      // Bracos com cotovelos dobrados bombeando
      pose.ombroE = s2 * 0.68;
      pose.cotoveloE = 0.65 + Math.max(0, s2) * 0.35;
      pose.ombroD = s1 * 0.68;
      pose.cotoveloD = 0.65 + Math.max(0, s1) * 0.35;
      return pose;
    }

    if (acao === 'andando') {
      const c = t * 9;
      const s1 = Math.sin(c);
      const s2 = Math.sin(c + Math.PI);
      pose.quadrilY = -Math.abs(Math.cos(c)) * 5;
      pose.colunaAng = 0.05;
      pose.coxaE = s1 * 0.36;
      pose.joelhoE = Math.max(0, -s1) * 0.45 + 0.05;
      pose.coxaD = s2 * 0.36;
      pose.joelhoD = Math.max(0, -s2) * 0.45 + 0.05;
      pose.ombroE = s2 * 0.35;
      pose.cotoveloE = 0.28;
      pose.ombroD = s1 * 0.35;
      pose.cotoveloD = 0.28;
      return pose;
    }

    if (acao.includes('pulando')) {
      const noAr = alturaDoChao > 8;
      if (noAr) {
        pose.colunaAng = 0.12;
        pose.coxaE = -0.45; pose.joelhoE = 0.85;
        pose.coxaD = 0.25;  pose.joelhoD = 0.55;
        pose.ombroE = -0.95; pose.cotoveloE = 0.45;
        pose.ombroD = -0.75; pose.cotoveloD = 0.45;
      } else {
        // Antecipacao / Aterrissagem com joelhos flexionados
        pose.quadrilY = 12;
        pose.coxaE = -0.25; pose.joelhoE = 0.50;
        pose.coxaD = -0.25; pose.joelhoD = 0.50;
      }
      return pose;
    }

    // Pose Parado (Idle vivo com respiracao, balanco sutil e gestos de expressao)
    const resp = Math.sin(t * 3.4);
    pose.quadrilY = resp * 2.2;
    pose.colunaAng = resp * 0.02;
    pose.pescocoAng = -resp * 0.025 + Math.sin(t * 1.8) * 0.03;
    pose.ombroE = 0.08 + resp * 0.04;
    pose.cotoveloE = 0.15 + resp * 0.05;
    pose.ombroD = -0.08 - resp * 0.04;
    pose.cotoveloD = 0.15 + resp * 0.05;

    if (expressao === 'bravo') {
      pose.ombroE = 0.35; pose.cotoveloE = 0.85;
      pose.ombroD = -0.35; pose.cotoveloD = 0.85;
    } else if (expressao === 'choque' || expressao === 'estrelas') {
      pose.ombroE = -0.55; pose.cotoveloE = 0.95;
      pose.ombroD = 0.55; pose.cotoveloD = 0.95;
    }
    return pose;
  }

  function desenharBracoArticulado(opts) {
    const { xOmbro, yOmbro, angOmbro, angCotovelo, corManga, corPele, ehRegata, ehChibi, estica = 0, corLuva = null } = opts;
    const lenBraco = ehChibi ? 20 : 38;
    const lenAnte = (ehChibi ? 18 : 36) + estica;
    const wOsso = ehChibi ? 18 : 24;

    ctx.save();
    ctx.translate(xOmbro, yOmbro);
    ctx.rotate(angOmbro);

    // Osso 1: Braco superior (Ombro -> Cotovelo)
    ctx.fillStyle = ehRegata ? corPele : corManga;
    ctx.beginPath(); ctx.roundRect(-wOsso / 2, -6, wOsso, lenBraco + 10, wOsso / 2); ctx.fill(); ctx.stroke();

    // Junta do Cotovelo -> Osso 2: Antebraco + Mao
    ctx.translate(0, lenBraco);
    ctx.rotate(-angCotovelo);
    ctx.fillStyle = ehRegata ? corPele : corManga;
    ctx.beginPath(); ctx.roundRect(-wOsso * 0.46, -4, wOsso * 0.92, lenAnte + 6, wOsso * 0.45); ctx.fill(); ctx.stroke();

    // Mao / Punho na extremidade
    ctx.fillStyle = corLuva || corPele;
    ctx.beginPath(); ctx.arc(0, lenAnte + 4, ehChibi ? 9 : 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.restore();
  }

  function desenharPernaArticulada(opts) {
    const { xQuadril, yQuadril, angCoxa, angJoelho, corCalca, corPele, tipo, ehChibi } = opts;
    const lenCoxa = ehChibi ? 14 : 35;
    const lenCanela = ehChibi ? 14 : 34;
    const wPerna = ehChibi ? 22 : 30;

    ctx.save();
    ctx.translate(xQuadril, yQuadril);
    ctx.rotate(angCoxa);

    // Osso 1: Coxa (Quadril -> Joelho)
    ctx.fillStyle = corCalca;
    ctx.beginPath(); ctx.roundRect(-wPerna / 2, -4, wPerna, lenCoxa + 8, 10); ctx.fill(); ctx.stroke();

    // Junta do Joelho -> Osso 2: Canela + Sapato
    ctx.translate(0, lenCoxa);
    ctx.rotate(angJoelho);

    if (ehChibi) {
      ctx.fillStyle = corCalca;
      ctx.beginPath(); ctx.roundRect(-wPerna * 0.45, -2, wPerna * 0.9, lenCanela + 4, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.roundRect(-13, lenCanela - 2, 26, 11, 5); ctx.fill(); ctx.stroke();
    } else if (tipo === 'luffy') {
      // Barra branca da bermuda no joelho + canela de pele + sandalia
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-wPerna * 0.48, -2, wPerna * 0.96, 8); ctx.strokeRect(-wPerna * 0.48, -2, wPerna * 0.96, 8);
      ctx.fillStyle = corPele;
      ctx.beginPath(); ctx.roundRect(-12, 6, 24, lenCanela - 4, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.beginPath(); ctx.roundRect(-16, lenCanela - 2, 36, 12, 6); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = corCalca;
      ctx.beginPath(); ctx.roundRect(-wPerna * 0.46, -2, wPerna * 0.92, lenCanela + 4, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = tipo === 'deku' ? '#dc2626' : '#334155';
      ctx.beginPath(); ctx.roundRect(-16, lenCanela - 2, 36, 13, 6); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function desenharAtor(opts) {
    const {
      tipo = 'luffy', sprite = null, x, y, chaoY, escala = 1, dir = 1,
      acao = 'parado', personagemFalando = false, expressao = 'normal',
      borracha = false, progB = 0, frame = 0, t = 0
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

    const pose = calcularPoseEsqueleto(acao, t, progB, alturaDoChao, borracha, expressao, ehChibi);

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
    ctx.lineWidth = 3.2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const yQuadril = ehChibi ? 72 : 118;

    // 1. OSSEATURA INFERIOR: Perna Esquerda + Perna Direita
    desenharPernaArticulada({ xQuadril: -18, yQuadril, angCoxa: pose.coxaE, angJoelho: pose.joelhoE, corCalca: ficha.calca, corPele, tipo, ehChibi });
    desenharPernaArticulada({ xQuadril: 18,  yQuadril, angCoxa: pose.coxaD, angJoelho: pose.joelhoD, corCalca: ficha.calca, corPele, tipo, ehChibi });

    // 2. COLUNA / TRONCO (Pivo na cintura)
    ctx.save();
    ctx.translate(0, yQuadril);
    ctx.rotate(pose.colunaAng);
    ctx.translate(0, -yQuadril);

    // Braco traseiro (atras do tronco)
    desenharBracoArticulado({
      xOmbro: ehChibi ? -38 : -56,
      yOmbro: ehChibi ? 32 : 38,
      angOmbro: pose.ombroE,
      angCotovelo: pose.cotoveloE,
      corManga: ficha.camisa,
      corPele,
      ehRegata,
      ehChibi,
      corLuva: ficha.acessorio === 'careca_capa' ? '#dc2626' : null
    });

    // Espadas do Zoro na cintura
    if (ficha.estiloRoupa === 'zoro_haramaki') {
      ctx.save();
      ctx.translate(-44, 106);
      ctx.rotate(-0.35);
      [-8, 0, 8].forEach(dy => {
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-38, dy - 3, 56, 6);
        ctx.fillStyle = '#facc15'; ctx.fillRect(14, dy - 5, 6, 10);
      });
      ctx.restore();
    }

    // Capa do Saitama
    if (ficha.acessorio === 'careca_capa') {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-44, 30); ctx.lineTo(-76, 162); ctx.lineTo(26, 162); ctx.lineTo(36, 30);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Tronco
    const wT = ehChibi ? 72 : 104;
    const hT = ehChibi ? 54 : 100;
    const yT = ehChibi ? 24 : 26;
    ctx.fillStyle = ficha.camisa;
    ctx.beginPath(); ctx.roundRect(-wT / 2, yT, wT, hT, 18); ctx.fill(); ctx.stroke();

    if (ehRegata) {
      ctx.fillStyle = corPele;
      ctx.beginPath(); ctx.roundRect(-18, 28, 36, 96, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.30)'; ctx.lineWidth = 2; ctx.stroke();

      if (ficha.cicatrizPeito) {
        ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(-10, 44); ctx.lineTo(10, 66); ctx.moveTo(10, 44); ctx.lineTo(-10, 66); ctx.stroke();
      }
      ctx.fillStyle = '#facc15';
      [78, 94, 110].forEach(by => { ctx.beginPath(); ctx.arc(0, by, 4.8, 0, Math.PI * 2); ctx.fill(); });
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
    } else if (ficha.estiloRoupa === 'zoro_haramaki') {
      ctx.fillStyle = '#4ade80'; ctx.fillRect(-52, 92, 104, 30); ctx.strokeRect(-52, 92, 104, 30);
    } else if (ficha.estiloRoupa === 'mochila_azul') {
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(-20, 26); ctx.lineTo(-20, 76); ctx.moveTo(20, 26); ctx.lineTo(20, 76); ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
    } else if (ficha.estiloRoupa === 'jaqueta_ninja') {
      ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 28); ctx.lineTo(0, 124); ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
      ctx.fillStyle = '#1d4ed8'; ctx.fillRect(-52, 106, 104, 14); ctx.strokeRect(-52, 106, 104, 14);
    } else if (ficha.estiloRoupa === 'faixa_roxa') {
      ctx.fillStyle = '#7e22ce'; ctx.beginPath(); ctx.roundRect(-54, 100, 108, 18, 8); ctx.fill(); ctx.stroke();
    } else if (ficha.estiloRoupa === 'kimono_azul') {
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath(); ctx.moveTo(-20, 26); ctx.lineTo(0, 52); ctx.lineTo(20, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillRect(-52, 104, 104, 16); ctx.strokeRect(-52, 104, 104, 16);
    } else if (ficha.estiloRoupa === 'armadura_saiyajin') {
      ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.roundRect(-44, 30, 88, 64, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15'; ctx.fillRect(-44, 44, 88, 12); ctx.strokeRect(-44, 44, 88, 12);
    } else if (ficha.estiloRoupa === 'cinto_heroi') {
      ctx.fillStyle = '#1e293b'; ctx.fillRect(-52, 106, 104, 14);
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 113, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (ficha.padraoRoupa === 'quadriculado') {
      ctx.save(); ctx.clip(); ctx.fillStyle = '#0f172a';
      for (let qx = -52; qx < 52; qx += 26) {
        for (let qy = 26; qy < 126; qy += 26) {
          if (((Math.abs(qx) + qy) / 26) % 2 === 0) ctx.fillRect(qx, qy, 13, 13);
        }
      }
      ctx.restore();
    }

    // 3. OSSO DO PESCOCO + CABECA (Pivo no pescoco)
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

    ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
    ctx.beginPath(); ctx.ellipse(-42, -22, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(42, -22, 12, 7, 0, 0, Math.PI * 2); ctx.fill();

    // Cabelo / Chapeu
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
    } else if (ficha.acessorio === 'cartola_rena') {
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-44, -102); ctx.lineTo(-68, -142); ctx.moveTo(-58, -126); ctx.lineTo(-72, -124);
      ctx.moveTo(44, -102); ctx.lineTo(68, -142); ctx.moveTo(58, -126); ctx.lineTo(72, -124);
      ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
      ctx.fillStyle = '#ec4899';
      ctx.beginPath(); ctx.roundRect(-44, -154, 88, 52, 10); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-68, -110, 136, 16, 8); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-10, -138); ctx.lineTo(10, -120); ctx.moveTo(10, -138); ctx.lineTo(-10, -120); ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
    } else if (ficha.acessorio === 'cabelo_goku') {
      ctx.beginPath();
      ctx.moveTo(-68, -82); ctx.lineTo(-92, -116); ctx.lineTo(-54, -112);
      ctx.lineTo(-68, -152); ctx.lineTo(-22, -124);
      ctx.lineTo(12, -158); ctx.lineTo(28, -120);
      ctx.lineTo(86, -128); ctx.lineTo(68, -82);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_vegeta' || ficha.acessorio === 'cabelo_gojo') {
      ctx.beginPath();
      ctx.moveTo(-68, -84); ctx.lineTo(-56, -144); ctx.lineTo(-24, -124);
      ctx.lineTo(0, -162); ctx.lineTo(24, -124);
      ctx.lineTo(56, -144); ctx.lineTo(68, -84);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_sasuke') {
      ctx.beginPath();
      ctx.moveTo(-68, -80); ctx.lineTo(-92, -110); ctx.lineTo(-52, -126);
      ctx.lineTo(0, -118); ctx.lineTo(68, -94); ctx.lineTo(48, -64); ctx.lineTo(18, -88);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_longo') {
      ctx.fillRect(-70, -90, 32, 148); ctx.strokeRect(-70, -90, 32, 148);
      ctx.beginPath(); ctx.roundRect(-70, -112, 140, 34, 16); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'careca_capa') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.beginPath(); ctx.ellipse(-28, -82, 14, 7, -0.4, 0, Math.PI * 2); ctx.fill();
    } else if (ficha.acessorio === 'coque_oculos') {
      ctx.beginPath(); ctx.arc(-44, -120, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-70, -112, 140, 34, 16); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_espetado') {
      ctx.beginPath();
      ctx.moveTo(-68, -82); ctx.lineTo(-70, -126); ctx.lineTo(-28, -108);
      ctx.lineTo(0, -138); ctx.lineTo(28, -108);
      ctx.lineTo(70, -126); ctx.lineTo(68, -82);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'bandana_loira') {
      ctx.beginPath();
      ctx.moveTo(-68, -84); ctx.lineTo(-74, -130); ctx.lineTo(-26, -110);
      ctx.lineTo(0, -140); ctx.lineTo(26, -110);
      ctx.lineTo(74, -130); ctx.lineTo(68, -84);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1d4ed8'; ctx.fillRect(-68, -96, 136, 18); ctx.strokeRect(-68, -96, 136, 18);
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-26, -93, 52, 12); ctx.strokeRect(-26, -93, 52, 12);
    } else {
      ctx.beginPath(); ctx.roundRect(-70, -112, 140, 34, 16); ctx.fill(); ctx.stroke();
    }

    // Olhos
    const piscando = (frame % 90) < 3;
    const ox1 = -26, ox2 = 26, oy = -40;
    if (ficha.detalheRosto === 'venda_preta') {
      ctx.fillStyle = '#0f172a'; ctx.fillRect(-68, -58, 136, 32);
    } else if (expressao === 'dor' || pose.esticaPescoco > 5) {
      ctx.beginPath();
      ctx.moveTo(ox1 - 12, oy - 10); ctx.lineTo(ox1 + 8, oy); ctx.lineTo(ox1 - 12, oy + 10);
      ctx.moveTo(ox2 + 12, oy - 10); ctx.lineTo(ox2 - 8, oy); ctx.lineTo(ox2 + 12, oy + 10);
      ctx.stroke();
    } else if (expressao === 'estrelas') {
      [ox1, ox2].forEach(ox => {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ox, oy, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(ox, oy, 10, 0, Math.PI * 2); ctx.fill();
      });
    } else if (piscando) {
      ctx.fillStyle = '#1e293b'; ctx.fillRect(ox1 - 12, oy - 2, 24, 4); ctx.fillRect(ox2 - 12, oy - 2, 24, 4);
    } else {
      const rOlho = expressao === 'choque' ? 19 : 16;
      [ox1, ox2].forEach(ox => {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ox, oy, rOlho, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(ox + 2, oy, rOlho * 0.50, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ox + 5, oy - 4, 3.5, 0, Math.PI * 2); ctx.fill();
      });
    }

    if (expressao === 'chorando') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
      ctx.fillRect(ox1 - 10, oy + 12, 20, 48); ctx.fillRect(ox2 - 10, oy + 12, 20, 48);
    }

    if (ficha.detalheRosto === 'cicatriz_luffy') {
      ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox2 - 8, oy + 20); ctx.lineTo(ox2 + 10, oy + 22); ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
    } else if (ficha.detalheRosto === 'cicatriz_zoro') {
      ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox1 - 6, oy - 16); ctx.lineTo(ox1 + 6, oy + 16); ctx.stroke();
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.2;
    } else if (ficha.detalheRosto === 'nariz_azul') {
      ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.arc(0, -24, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (ficha.detalheRosto === 'bigodes_raposa') {
      ctx.lineWidth = 2.2;
      for (let m = 0; m < 3; m++) {
        const my = -22 + m * 6;
        ctx.beginPath(); ctx.moveTo(-56, my); ctx.lineTo(-34, my + 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(34, my + 2); ctx.lineTo(56, my); ctx.stroke();
      }
      ctx.lineWidth = 3.2;
    } else if (ficha.detalheRosto === 'bambu') {
      ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.roundRect(-34, -14, 68, 15, 6); ctx.fill(); ctx.stroke();
    }

    ctx.beginPath();
    if (expressao === 'bravo') {
      ctx.moveTo(ox1 - 14, oy - 26); ctx.lineTo(ox1 + 12, oy - 17);
      ctx.moveTo(ox2 + 14, oy - 26); ctx.lineTo(ox2 - 12, oy - 17);
    } else {
      ctx.moveTo(ox1 - 12, oy - 22); ctx.lineTo(ox1 + 12, oy - 25);
      ctx.moveTo(ox2 + 12, oy - 22); ctx.lineTo(ox2 - 12, oy - 25);
    }
    ctx.stroke();

    if (ficha.detalheRosto !== 'bambu') {
      if (personagemFalando || expressao === 'choque' || expressao === 'estrelas' || pose.esticaPescoco > 5) {
        ctx.fillStyle = '#450a0a'; ctx.beginPath(); ctx.roundRect(-20, -10, 40, 26, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.ellipse(0, 9, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
      } else if (expressao === 'bravo') {
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-22, -8, 44, 18, 7); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-22, 1); ctx.lineTo(22, 1); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, -6, 18, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
      }
    }

    if (expressao === 'choque') {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.moveTo(-52, -72); ctx.quadraticCurveTo(-62, -48, -52, -42); ctx.quadraticCurveTo(-42, -48, -52, -72); ctx.fill(); ctx.stroke();
    }
    ctx.restore(); // Fim cabeca

    // 4. BRACO DIANTEIRO (Sobre o tronco, com cotovelo e esticamento de borracha)
    desenharBracoArticulado({
      xOmbro: ehChibi ? 38 : 56,
      yOmbro: ehChibi ? 32 : 38,
      angOmbro: pose.ombroD,
      angCotovelo: pose.cotoveloD,
      corManga: ficha.camisa,
      corPele,
      ehRegata,
      ehChibi,
      estica: tipo === 'luffy' ? pose.esticaBraco : 0,
      corLuva: ficha.acessorio === 'careca_capa' ? '#dc2626' : null
    });

    ctx.restore(); // Fim tronco
    ctx.restore(); // Fim ator
  }

  function desenharNuvemBriga(W, H, cx, cy, t) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#1e293b';

    const itens = [
      { cor: '#facc15', w: 28, h: 10, vel: 1.8, fase: 0.0, rot: 8 },
      { cor: '#38bdf8', w: 24, h: 14, vel: 2.2, fase: 0.35, rot: -10 },
      { cor: '#ef4444', w: 18, h: 18, vel: 2.0, fase: 0.70, rot: 12 }
    ];
    itens.forEach((it, idx) => {
      const ciclo = (t * it.vel + it.fase) % 1;
      const ix = (idx - 1) * 70 + Math.sin(ciclo * Math.PI) * (idx === 0 ? -40 : 40);
      const iy = -50 - Math.sin(ciclo * Math.PI) * (H * 0.26);
      ctx.save(); ctx.translate(ix, iy); ctx.rotate(t * it.rot);
      ctx.fillStyle = it.cor; ctx.beginPath(); ctx.roundRect(-it.w / 2, -it.h / 2, it.w, it.h, 5); ctx.fill(); ctx.stroke();
      ctx.restore();
    });

    const bolhas = [
      { dx: -64, dy: 10, r: 54, fase: 0 }, { dx: 64, dy: 14, r: 58, fase: 1.5 },
      { dx: 0, dy: -34, r: 62, fase: 3.0 }, { dx: -38, dy: -18, r: 48, fase: 4.2 },
      { dx: 42, dy: -16, r: 50, fase: 5.1 }, { dx: 0, dy: 20, r: 68, fase: 2.1 }
    ];
    const coords = bolhas.map(b => ({
      x: b.dx + Math.cos(t * 9 + b.fase) * 10,
      y: b.dy + Math.sin(t * 9 + b.fase) * 8,
      r: b.r * (1 + Math.sin(t * 12 + b.fase) * 0.10)
    }));
    coords.forEach(c => { ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.stroke(); });
    ctx.fillStyle = '#f8fafc';
    coords.forEach(c => { ctx.beginPath(); ctx.arc(c.x, c.y, c.r - 1.5, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
  }

  function desenharPOVMaos(W, H, t) {
    ctx.save();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.5;
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.roundRect(W * 0.14, H * 0.30, W * 0.72, H * 0.34, 24); ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(W * 0.18, H * 0.33, W * 0.64, H * 0.28);
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.roundRect(W * 0.56, H * 0.48, W * 0.20, H * 0.08, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.round(W * 0.032)}px system-ui, sans-serif`; ctx.textAlign = 'center';
    ctx.fillText('PULAR', W * 0.66, H * 0.53);
    const aperto = Math.sin(t * 16) * 8;
    ctx.fillStyle = '#f6c28b';
    ctx.beginPath(); ctx.roundRect(W * 0.12, H * 0.48 + aperto, 40, 140, 20); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(W * 0.78, H * 0.48 - aperto, 40, 140, 20); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function desenharPlacaImpacto(W, H, texto) {
    if (!texto) return;
    ctx.save();
    ctx.translate(W * 0.5, H * 0.17);
    ctx.rotate(-0.03);
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.roundRect(-W * 0.30, -32, W * 0.60, 64, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.font = `900 ${Math.round(W * 0.062)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 6; ctx.strokeStyle = '#1e293b';
    ctx.strokeText(texto.toUpperCase(), 0, 13);
    ctx.fillText(texto.toUpperCase(), 0, 13);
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
    const ts = window.TIMESTAMPS || { duracao_total: 35, palavras: [], blocos_meta: [] };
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

    const modoCam = meta.camera || 'plano_medio';
    let camZoom = 1.0, camX = W * 0.5, camY = H * 0.5;
    if (modoCam === 'close') {
      camZoom = 1.72 + progB * 0.06; camY = H * 0.42;
    } else if (modoCam === 'acao_depois_close') {
      if (progB < 0.65) { camZoom = 1.02; camY = H * 0.50; }
      else { camZoom = 1.72; camY = H * 0.42; }
    } else {
      camZoom = 1.02 + progB * 0.04; camY = H * 0.50;
    }

    const emClose = camZoom > 1.4;
    const cenarioAtual = meta.cenario || 'porto';
    const atorPrincipal = meta.ator || 'luffy';

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    const acaoBruta = meta.acao || 'parado';
    const velScroll = (!emClose && (acaoBruta === 'correndo' || acaoBruta === 'pulando')) ? 360 : 0;
    desenharCenario(W, H, cenarioAtual, t * velScroll, t);

    if (meta.briga_fumaca && !emClose) {
      const chaoY = H * 0.54;
      desenharNuvemBriga(W, H, W * 0.46, chaoY + 40, t);
      if (meta.luffy_entrando) {
        desenharAtor({
          tipo: 'luffy', x: W * 0.78, y: chaoY, chaoY, dir: -1,
          escala: s * 0.98, acao: 'correndo', expressao: 'choque', progB, frame, t
        });
      }
    } else if (meta.pov_maos && !emClose) {
      desenharPOVMaos(W, H, t);
    } else {
      const chaoY = H * 0.54;
      let saltoY = 0;
      if (!emClose && acaoBruta.includes('pulando')) {
        const janela = clamp((progB - 0.15) / 0.65, 0, 1);
        saltoY = Math.sin(janela * Math.PI) * (H * 0.21);
      }

      if (meta.rival) {
        desenharAtor({
          tipo: meta.rival,
          x: W * 0.26, y: chaoY, chaoY,
          escala: s * 0.96,
          acao: emClose ? 'parado' : (meta.acao_rival || 'parado'),
          personagemFalando: Boolean(meta.rival_fala && atual),
          expressao: meta.expressao_rival || 'bravo',
          progB, frame, t
        });
      }

      if (meta.aliado && !emClose) {
        desenharAtor({
          tipo: meta.aliado,
          x: W * 0.82, y: chaoY, chaoY,
          dir: -1, escala: s * 0.96,
          acao: meta.acao_aliado || 'parado',
          expressao: meta.expressao_aliado || 'choque',
          progB, frame, t
        });
      }

      desenharAtor({
        tipo: atorPrincipal,
        sprite: meta.sprite || null,
        x: meta.rival ? W * 0.56 : W * 0.50,
        y: chaoY - saltoY, chaoY,
        escala: s * 1.0,
        acao: emClose ? 'parado' : acaoBruta,
        borracha: Boolean(meta.borracha || acaoBruta === 'bofetada' || acaoBruta === 'queda'),
        personagemFalando: Boolean(meta.personagem_fala && atual),
        expressao: meta.expressao || 'normal',
        progB, frame, t
      });
    }

    ctx.restore();

    if (meta.placa && progB < 0.55) desenharPlacaImpacto(W, H, meta.placa);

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
        ctx.lineWidth = Math.max(6, W * 0.014);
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
      const getDur = () => (window.TIMESTAMPS && window.TIMESTAMPS.duracao_total) || 25;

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