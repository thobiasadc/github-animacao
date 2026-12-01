(function () {
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  const cacheImagens = {};
  const cacheTexturas = {};

  const ELENCO_PADRAO = {
  "bento":   { "nome": "Bento",   "escalaBase": 1.00, "cabeca": "#fde047", "camisa": "#facc15", "calca": "#1d4ed8", "cabelo": "#2563eb", "acessorio": "bone" },
  "mae":     { "nome": "Mae",     "escalaBase": 1.04, "cabeca": "#fde047", "camisa": "#ec4899", "calca": "#1e3a8a", "cabelo": "#451a03", "acessorio": "coque_oculos" },
  "avo":     { "nome": "Avo",     "escalaBase": 0.98, "cabeca": "#fde047", "camisa": "#c084fc", "calca": "#581c87", "cabelo": "#e2e8f0", "acessorio": "coque_oculos" },
  "crianca": { "nome": "Lucas",   "escalaBase": 0.90, "cabeca": "#fed7aa", "camisa": "#38bdf8", "calca": "#1e3a8a", "cabelo": "#78350f", "acessorio": "franja" },
  "lobo":    { "nome": "Alfa",    "escalaBase": 1.05, "cabeca": "#94a3b8", "camisa": "#475569", "calca": "#334155", "cabelo": "#64748b", "acessorio": "orelhas_lobo", "olhoBrilho": "#facc15" },
  "cacador": { "nome": "Cacador", "escalaBase": 1.12, "cabeca": "#fdba74", "camisa": "#991b1b", "calca": "#1c1917", "cabelo": "#451a03", "acessorio": "chapeu" },
  "rival":   { "nome": "Rival",   "escalaBase": 1.02, "cabeca": "#fde047", "camisa": "#ef4444", "calca": "#7f1d1d", "cabelo": "#dc2626", "acessorio": "faixa" },

  "luffy":   { "nome": "Luffy Bloco",   "escalaBase": 0.98, "cabeca": "#fed7aa", "camisa": "#dc2626", "calca": "#1d4ed8", "cabelo": "#0f172a", "acessorio": "chapeu_palha", "detalheRosto": "cicatriz_luffy" },
  "zoro":    { "nome": "Zoro Bloco",    "escalaBase": 1.04, "cabeca": "#fed7aa", "camisa": "#15803d", "calca": "#14532d", "cabelo": "#22c55e", "acessorio": "cabelo_espetado", "detalheRosto": "cicatriz_zoro" },
  "chopper": { "nome": "Chopper Bloco", "escalaBase": 0.74, "cabeca": "#d97706", "camisa": "#f472b6", "calca": "#92400e", "cabelo": "#ec4899", "acessorio": "cartola_rena", "detalheRosto": "nariz_azul" },
  "naruto":  { "nome": "Naruto Bloco",  "escalaBase": 0.98, "cabeca": "#fed7aa", "camisa": "#f97316", "calca": "#ea580c", "cabelo": "#facc15", "acessorio": "bandana_loira", "detalheRosto": "bigodes_raposa" },
  "sasuke":  { "nome": "Sasuke Bloco",  "escalaBase": 1.00, "cabeca": "#ffedd5", "camisa": "#1e3a8a", "calca": "#e2e8f0", "cabelo": "#0f172a", "acessorio": "cabelo_sasuke" },
  "goku":    { "nome": "Goku Bloco",    "escalaBase": 1.05, "cabeca": "#fed7aa", "camisa": "#ea580c", "calca": "#ea580c", "cabelo": "#0f172a", "acessorio": "cabelo_goku" },
  "vegeta":  { "nome": "Vegeta Bloco",  "escalaBase": 0.96, "cabeca": "#fed7aa", "camisa": "#1d4ed8", "calca": "#1e3a8a", "cabelo": "#0f172a", "acessorio": "cabelo_vegeta" },
  "tanjiro": { "nome": "Tanjiro Bloco", "escalaBase": 0.96, "cabeca": "#fed7aa", "camisa": "#10b981", "calca": "#0f172a", "cabelo": "#7f1d1d", "acessorio": "cabelo_espetado", "detalheRosto": "marca_testa", "padraoRoupa": "quadriculado" },
  "nezuko":  { "nome": "Nezuko Bloco",  "escalaBase": 0.86, "cabeca": "#ffedd5", "camisa": "#f472b6", "calca": "#3f2e21", "cabelo": "#0f172a", "acessorio": "cabelo_longo", "detalheRosto": "bambu" },
  "gojo":    { "nome": "Gojo Bloco",    "escalaBase": 1.08, "cabeca": "#ffedd5", "camisa": "#1e293b", "calca": "#0f172a", "cabelo": "#f8fafc", "acessorio": "cabelo_gojo", "detalheRosto": "venda_preta" },
  "saitama": { "nome": "Saitama Bloco", "escalaBase": 1.03, "cabeca": "#fed7aa", "camisa": "#facc15", "calca": "#facc15", "cabelo": "#f8fafc", "acessorio": "careca_capa" },
  "deku":    { "nome": "Deku Bloco",    "escalaBase": 0.95, "cabeca": "#fed7aa", "camisa": "#065f46", "calca": "#064e3b", "cabelo": "#15803d", "acessorio": "cabelo_espetado", "detalheRosto": "sardas" }
};
  window.ELENCO = ELENCO_PADRAO;

  // Configuracao optica de direcao de luz por cenario
  const LUZ_CENARIO = {
    floresta: { dirX: 0.72, dirY: -0.70, corRim: 'rgba(186, 230, 253, 0.55)', corFeixe: 'rgba(186, 230, 253, 0.08)', sombraSkew: -0.55, sombraAlpha: 0.44 },
    jogo_dia: { dirX: -0.65, dirY: -0.75, corRim: 'rgba(254, 249, 195, 0.60)', corFeixe: 'rgba(255, 255, 255, 0.11)', sombraSkew: 0.52, sombraAlpha: 0.34 },
    lava:     { dirX: 0.0, dirY: 0.85,  corRim: 'rgba(251, 146, 60, 0.65)',  corFeixe: 'rgba(249, 115, 22, 0.10)',  sombraSkew: 0.15, sombraAlpha: 0.48 },
    torre:    { dirX: 0.0, dirY: 0.85,  corRim: 'rgba(251, 146, 60, 0.65)',  corFeixe: 'rgba(249, 115, 22, 0.10)',  sombraSkew: 0.15, sombraAlpha: 0.48 },
    sala:     { dirX: -0.60, dirY: -0.60, corRim: 'rgba(147, 197, 253, 0.45)', corFeixe: 'rgba(147, 197, 253, 0.09)', sombraSkew: 0.48, sombraAlpha: 0.38 },
    cozinha:  { dirX: 0.60, dirY: -0.65, corRim: 'rgba(254, 240, 138, 0.50)', corFeixe: 'rgba(255, 255, 255, 0.12)', sombraSkew: -0.45, sombraAlpha: 0.32 }
  };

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
      for (let i = 0; i < 64; i++) {
        octx.fillRect((i * 29) % 92, (i * 47) % 92, 5, 7);
      }
      octx.fillStyle = 'rgba(0,0,0,0.16)';
      for (let i = 0; i < 24; i++) {
        octx.fillRect((i * 41) % 90, (i * 19) % 90, 8, 4);
      }
      octx.strokeStyle = 'rgba(0,0,0,0.22)';
      octx.lineWidth = 2;
      octx.strokeRect(1, 1, 94, 94);
    } else if (tipo === 'rocha') {
      octx.fillStyle = corDetalhe;
      octx.beginPath(); octx.arc(24, 28, 16, 0, Math.PI * 2); octx.fill();
      octx.beginPath(); octx.arc(70, 66, 20, 0, Math.PI * 2); octx.fill();
      octx.strokeStyle = 'rgba(255,255,255,0.07)';
      octx.strokeRect(2, 2, 92, 92);
    } else if (tipo === 'madeira') {
      octx.fillStyle = corDetalhe;
      for (let y = 0; y < 96; y += 24) {
        octx.fillRect(0, y, 96, 3);
        octx.fillRect((y * 2) % 60, y + 8, 28, 2);
      }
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
    if (emClose) return 'parado';
    if (!acaoBruta) return 'parado';
    if (acaoBruta === 'parado_depois_correndo') return progB < 0.45 ? 'parado' : 'correndo';
    if (acaoBruta === 'correndo_depois_parado') return progB < 0.65 ? 'correndo' : 'parado';
    if (acaoBruta === 'parado_depois_pulando') return progB < 0.35 ? 'parado' : 'pulando';
    return acaoBruta;
  }

  function desenharRaiosVolumetricos(W, H, origemX, origemY, alvoX1, alvoX2, cor) {
    ctx.save();
    for (let r = 0; r < 4; r++) {
      const a1 = alvoX1 + r * ((alvoX2 - alvoX1) / 3.5);
      const a2 = a1 + W * 0.14;
      const grad = ctx.createLinearGradient(origemX, origemY, (a1 + a2) * 0.5, H * 0.74);
      grad.addColorStop(0, cor);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(origemX - 18, origemY);
      ctx.lineTo(origemX + 18, origemY);
      ctx.lineTo(a2, H * 0.74);
      ctx.lineTo(a1, H * 0.74);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function desenharCenario(W, H, tipo, scrollX, t) {
    const imgBg = carregarImagem(`${tipo}.png`);
    if (imgBg) { ctx.drawImage(imgBg, 0, 0, W, H); return; }
    const luz = LUZ_CENARIO[tipo] || LUZ_CENARIO.jogo_dia;

    if (tipo === 'floresta') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#020617'); g.addColorStop(0.55, '#0f172a'); g.addColorStop(1, '#064e3b');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // Estrelas sutis
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let st = 0; st < 22; st++) {
        ctx.fillRect((st * 83) % W, (st * 47) % (H * 0.35), 2, 2);
      }

      // Lua cheia com halo atmosferico
      const lx = W * 0.78, ly = H * 0.16;
      const halo = ctx.createRadialGradient(lx, ly, 12, lx, ly, 210);
      halo.addColorStop(0, 'rgba(254, 249, 195, 1)');
      halo.addColorStop(0.22, 'rgba(186, 230, 253, 0.35)');
      halo.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(lx, ly, 210, 0, Math.PI * 2); ctx.fill();

      // Camada distante desfocada (Depth of Field)
      ctx.save();
      ctx.filter = 'blur(3px)';
      for (let i = 0; i < 6; i++) {
        const tx = ((i * 155 - scrollX * 0.25) % (W + 160) + (W + 160)) % (W + 160) - 80;
        ctx.fillStyle = '#064e3b';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.20); ctx.lineTo(tx - 72, H * 0.68); ctx.lineTo(tx + 72, H * 0.68); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Raios de luar atravessando as copas
      desenharRaiosVolumetricos(W, H, lx, ly, W * 0.05, W * 0.75, luz.corFeixe);

      // Camada media (pinheiros com lado direito iluminado pelo luar)
      for (let i = 0; i < 5; i++) {
        const tx = ((i * 190 - scrollX * 0.58) % (W + 200) + (W + 200)) % (W + 200) - 100;
        ctx.fillStyle = '#291d14'; ctx.fillRect(tx - 14, H * 0.48, 28, H * 0.26);
        // Metade esquerda sombreada, metade direita iluminada
        ctx.fillStyle = '#064e3b';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.25); ctx.lineTo(tx - 72, H * 0.52); ctx.lineTo(tx, H * 0.52); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.25); ctx.lineTo(tx, H * 0.52); ctx.lineTo(tx + 72, H * 0.52); ctx.closePath(); ctx.fill();

        ctx.fillStyle = '#047857';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.35); ctx.lineTo(tx - 84, H * 0.63); ctx.lineTo(tx, H * 0.63); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.moveTo(tx, H * 0.35); ctx.lineTo(tx, H * 0.63); ctx.lineTo(tx + 84, H * 0.63); ctx.closePath(); ctx.fill();
      }

      // Vagalumes com glow
      for (let v = 0; v < 14; v++) {
        const vx = ((v * 97 - scrollX * 0.85 + Math.sin(t * 2 + v) * 25) % W + W) % W;
        const vy = H * (0.28 + (v % 5) * 0.08) + Math.cos(t * 3 + v) * 14;
        const alfa = 0.40 + 0.60 * Math.sin(t * 5 + v * 1.7);
        ctx.save();
        ctx.shadowColor = '#facc15'; ctx.shadowBlur = 10;
        ctx.fillStyle = `rgba(250, 204, 21, ${alfa})`;
        ctx.beginPath(); ctx.arc(vx, vy, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Neblina rasteira
      const fog = ctx.createLinearGradient(0, H * 0.56, 0, H * 0.74);
      fog.addColorStop(0, 'rgba(16, 185, 129, 0)');
      fog.addColorStop(1, 'rgba(167, 243, 208, 0.26)');
      ctx.fillStyle = fog; ctx.fillRect(0, H * 0.56, W, H * 0.18);

      // Chao texturizado + luz do luar na grama
      ctx.save();
      ctx.translate(-(scrollX % 96), H * 0.72);
      ctx.fillStyle = obterTextura('grama_terra', '#065f46', '#10b981');
      ctx.fillRect(0, 0, W + 192, H * 0.05);
      ctx.fillStyle = obterTextura('rocha', '#1e293b', '#0f172a');
      ctx.fillRect(0, H * 0.05, W + 192, H * 0.25);
      ctx.restore();
    } else if (tipo === 'lava' || tipo === 'torre') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#090d16'); g.addColorStop(0.55, '#450a0a'); g.addColorStop(1, '#ea580c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // Pilares de rocha ao fundo
      ctx.save();
      ctx.filter = 'blur(2px)';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      for (let i = 0; i < 4; i++) {
        const px = ((i * 210 - scrollX * 0.45) % (W + 140) + (W + 140)) % (W + 140) - 70;
        ctx.fillRect(px, 0, 68, H * 0.74);
      }
      ctx.restore();

      // ClarÃ£o laranja subindo da lava
      const glowLava = ctx.createLinearGradient(0, H * 0.45, 0, H * 0.78);
      glowLava.addColorStop(0, 'rgba(249, 115, 22, 0)');
      glowLava.addColorStop(1, 'rgba(251, 146, 60, 0.38)');
      ctx.fillStyle = glowLava; ctx.fillRect(0, H * 0.45, W, H * 0.33);

      // Fagulhas subindo
      for (let f = 0; f < 18; f++) {
        const fx = ((f * 73 - scrollX * 0.5) % W + W) % W;
        const fy = H * 0.75 - ((t * 150 + f * 45) % (H * 0.58));
        ctx.fillStyle = 'rgba(253, 186, 116, 0.85)';
        ctx.beginPath(); ctx.arc(fx, fy, 3, 0, Math.PI * 2); ctx.fill();
      }

      ctx.save();
      ctx.translate(-(scrollX % 96), H * 0.72);
      ctx.fillStyle = obterTextura('rocha', '#334155', '#1e293b');
      ctx.fillRect(0, 0, W + 192, H * 0.06);
      ctx.restore();
      ctx.fillStyle = '#ea580c'; ctx.fillRect(0, H * 0.76, W, H * 0.24);
    } else if (tipo === 'sala' || tipo === 'cozinha') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, tipo === 'sala' ? '#0f172a' : '#fef3c7');
      g.addColorStop(1, tipo === 'sala' ? '#1e293b' : '#fde68a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // Janela com feixe de luz entrando na parede
      const jx = tipo === 'sala' ? W * 0.14 : W * 0.66;
      ctx.fillStyle = tipo === 'sala' ? '#1e3a8a' : '#bae6fd';
      ctx.fillRect(jx, H * 0.16, W * 0.22, H * 0.20);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 6; ctx.strokeRect(jx, H * 0.16, W * 0.22, H * 0.20);
      desenharRaiosVolumetricos(W, H, jx + W * 0.11, H * 0.26, W * 0.20, W * 0.80, luz.corFeixe);

      ctx.fillStyle = obterTextura('madeira', tipo === 'sala' ? '#78350f' : '#94a3b8', 'rgba(0,0,0,0.22)');
      ctx.fillRect(0, H * 0.72, W, H * 0.28);
    } else {
      // Cenario jogo_dia com montanhas distantes desfocadas e raios de sol
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#0284c7'); g.addColorStop(1, '#bae6fd');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.filter = 'blur(3px)';
      ctx.fillStyle = '#38bdf8';
      for (let m = 0; m < 4; m++) {
        const mx = ((m * 240 - scrollX * 0.22) % (W + 240) + (W + 240)) % (W + 240) - 120;
        ctx.beginPath(); ctx.moveTo(mx, H * 0.34); ctx.lineTo(mx - 110, H * 0.72); ctx.lineTo(mx + 110, H * 0.72); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      desenharRaiosVolumetricos(W, H, W * 0.18, 0, W * 0.10, W * 0.88, luz.corFeixe);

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
    ctx.filter = 'blur(5px)';
    ctx.fillStyle = tipo === 'lava' ? 'rgba(9, 13, 22, 0.88)' : 'rgba(2, 6, 23, 0.84)';
    for (let i = 0; i < 3; i++) {
      const fx = ((i * 340 - scrollX * 1.95) % (W + 260) + (W + 260)) % (W + 260) - 130;
      ctx.beginPath();
      ctx.arc(fx, H * 0.76, 58, Math.PI, 0);
      ctx.arc(fx + 44, H * 0.77, 45, Math.PI, 0);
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
    const luz = LUZ_CENARIO[cenario] || LUZ_CENARIO.jogo_dia;
    const esc = escala * (ficha.escalaBase || 1);

    // 1. Sombra projetada no chao (Cast Shadow) na direcao oposta a luz + sombra de contato
    const alturaDoChao = Math.max(0, chaoY - y);
    const fatorSombra = clamp(1 - alturaDoChao / 320, 0.30, 1);
    const baseSombraY = chaoY + 186 * esc;
    ctx.save();
    ctx.translate(x, baseSombraY);
    ctx.transform(1, 0, luz.sombraSkew * fatorSombra, 0.24 * fatorSombra, 0, 0);
    ctx.fillStyle = `rgba(0, 0, 0, ${luz.sombraAlpha * fatorSombra})`;
    ctx.beginPath();
    ctx.roundRect(-55 * esc, -220 * esc, 110 * esc, 220 * esc, 24);
    ctx.fill();
    ctx.restore();

    // 2. Particulas de poeira nos pes ao correr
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

        // Capa branca atras (Saitama)
    if (ficha.acessorio === 'careca_capa') {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-wTronco * 0.45, 32);
      ctx.lineTo(-wTronco * 0.85, 165);
      ctx.lineTo(wTronco * 0.25, 165);
      ctx.lineTo(wTronco * 0.35, 32);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Tronco com iluminacao direcional + Rim Light
    const wTronco = 108 * fatorPerfil;
        ctx.fillStyle = ficha.camisa;
    ctx.beginPath(); ctx.roundRect(-wTronco / 2, 28, wTronco, 102, 14); ctx.fill();
    if (ficha.padraoRoupa === 'quadriculado') {
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#0f172a';
      for (let qx = -60; qx < 60; qx += 26) {
        for (let qy = 28; qy < 130; qy += 26) {
          if (((Math.abs(qx) + qy) / 26) % 2 === 0) ctx.fillRect(qx, qy, 13, 13);
        }
      }
      ctx.restore();
    }
    const gradTronco = ctx.createLinearGradient(luz.dirX * 60 * dir, luz.dirY * 60, -luz.dirX * 60 * dir, -luz.dirY * 60);
    gradTronco.addColorStop(0, luz.corRim);
    gradTronco.addColorStop(0.5, 'rgba(0,0,0,0)');
    gradTronco.addColorStop(1, 'rgba(0,0,0,0.34)');
    ctx.fillStyle = gradTronco; ctx.fill(); ctx.stroke();

    // Cabeca com luz direcional + luz de recorte
    const wCab = 132 * fatorPerfil;
    ctx.save();
    ctx.rotate(-inclinacao * 0.30);
    ctx.fillStyle = ficha.cabeca;
    ctx.beginPath(); ctx.roundRect(-wCab / 2, -106, wCab, 130, 18); ctx.fill();

    const gradCab = ctx.createLinearGradient(luz.dirX * 70 * dir, luz.dirY * 70 - 40, -luz.dirX * 70 * dir, -luz.dirY * 70 - 40);
    gradCab.addColorStop(0, luz.corRim);
    gradCab.addColorStop(0.45, 'rgba(0,0,0,0)');
    gradCab.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = gradCab; ctx.fill();
    ctx.stroke();

        // Acessorios da Biblioteca de Elenco e Animes
    ctx.fillStyle = ficha.cabelo;
    if (ficha.acessorio === 'chapeu_palha') {
      // Cabelo preto curto + Chapeu de palha com faixa vermelha
      ctx.beginPath(); ctx.roundRect(-wCab / 2 - 2, -108, wCab + 4, 28, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(0, -106, wCab * 0.44, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-wCab * 0.44, -116, wCab * 0.88, 11); ctx.strokeRect(-wCab * 0.44, -116, wCab * 0.88, 11);
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.roundRect(-wCab * 0.72, -108, wCab * 1.44, 14, 7); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cartola_rena') {
      // Chifres de rena + Cartola rosa com X
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-wCab * 0.38, -104); ctx.lineTo(-wCab * 0.56, -142); ctx.moveTo(-wCab * 0.48, -126); ctx.lineTo(-wCab * 0.62, -124);
      ctx.moveTo(wCab * 0.38, -104); ctx.lineTo(wCab * 0.56, -142); ctx.moveTo(wCab * 0.48, -126); ctx.lineTo(wCab * 0.62, -124);
      ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
      ctx.fillStyle = '#ec4899';
      ctx.beginPath(); ctx.roundRect(-wCab * 0.36, -158, wCab * 0.72, 54, 10); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-wCab * 0.56, -112, wCab * 1.12, 16, 8); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-10, -140); ctx.lineTo(10, -122); ctx.moveTo(10, -140); ctx.lineTo(-10, -122); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    } else if (ficha.acessorio === 'bandana_loira') {
      // Cabelo loiro espetado + Bandana ninja azul com placa metalica
      ctx.beginPath();
      ctx.moveTo(-wCab * 0.52, -96); ctx.lineTo(-wCab * 0.62, -135); ctx.lineTo(-wCab * 0.25, -115);
      ctx.lineTo(-wCab * 0.05, -148); ctx.lineTo(wCab * 0.15, -115);
      ctx.lineTo(wCab * 0.42, -142); ctx.lineTo(wCab * 0.54, -96);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(-wCab / 2 - 2, -98, wCab + 4, 22); ctx.strokeRect(-wCab / 2 - 2, -98, wCab + 4, 22);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-wCab * 0.22, -95, wCab * 0.48, 16); ctx.strokeRect(-wCab * 0.22, -95, wCab * 0.48, 16);
    } else if (ficha.acessorio === 'cabelo_goku') {
      // Pontas grandes estilo Goku
      ctx.beginPath();
      ctx.moveTo(-wCab * 0.52, -92); ctx.lineTo(-wCab * 0.78, -125); ctx.lineTo(-wCab * 0.40, -120);
      ctx.lineTo(-wCab * 0.55, -162); ctx.lineTo(-wCab * 0.12, -132);
      ctx.lineTo(wCab * 0.18, -168); ctx.lineTo(wCab * 0.32, -128);
      ctx.lineTo(wCab * 0.74, -136); ctx.lineTo(wCab * 0.52, -92);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_vegeta' || ficha.acessorio === 'cabelo_gojo') {
      // Chama alta para cima (Vegeta / Gojo)
      ctx.beginPath();
      ctx.moveTo(-wCab * 0.50, -94); ctx.lineTo(-wCab * 0.42, -152); ctx.lineTo(-wCab * 0.18, -132);
      ctx.lineTo(0, -172); ctx.lineTo(wCab * 0.18, -132);
      ctx.lineTo(wCab * 0.42, -152); ctx.lineTo(wCab * 0.50, -94);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_sasuke') {
      // Pontas arrepiadas para tras + franja
      ctx.beginPath();
      ctx.moveTo(-wCab * 0.52, -88); ctx.lineTo(-wCab * 0.78, -118); ctx.lineTo(-wCab * 0.45, -135);
      ctx.lineTo(0, -126); ctx.lineTo(wCab * 0.52, -104); ctx.lineTo(wCab * 0.35, -72); ctx.lineTo(wCab * 0.12, -96);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_espetado') {
      // Cabelo espetado medio (Zoro, Tanjiro, Deku)
      ctx.beginPath();
      ctx.moveTo(-wCab * 0.52, -94); ctx.lineTo(-wCab * 0.55, -132); ctx.lineTo(-wCab * 0.22, -114);
      ctx.lineTo(0, -142); ctx.lineTo(wCab * 0.24, -114);
      ctx.lineTo(wCab * 0.55, -130); ctx.lineTo(wCab * 0.52, -94);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_longo') {
      // Cabelo longo atras (Nezuko)
      ctx.fillRect(-wCab * 0.54, -96, wCab * 0.28, 155); ctx.strokeRect(-wCab * 0.54, -96, wCab * 0.28, 155);
      ctx.beginPath(); ctx.roundRect(-wCab / 2 - 2, -112, wCab + 4, 32, 14); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'careca_capa') {
      // Brilho na careca (Saitama)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.beginPath(); ctx.ellipse(-wCab * 0.22, -84, 14, 7, -0.4, 0, Math.PI * 2); ctx.fill();
    } else if (ficha.acessorio === 'orelhas_lobo') {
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
        ctx.save(); ctx.shadowColor = ficha.olhoBrilho; ctx.shadowBlur = 18; ctx.fillStyle = ficha.olhoBrilho;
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
    } else     // Detalhes faciais da Biblioteca de Animes
    if (ficha.detalheRosto === 'venda_preta') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-wCab / 2 - 2, -62, wCab + 4, 34);
    } else if (ficha.detalheRosto === 'nariz_azul') {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath(); ctx.arc(10 * fatorPerfil, -28, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (ficha.detalheRosto === 'bigodes_raposa') {
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
      for (let m = 0; m < 3; m++) {
        const my = -24 + m * 7;
        ctx.beginPath(); ctx.moveTo(-wCab * 0.42, my); ctx.lineTo(-wCab * 0.22, my + 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wCab * 0.26, my + 2); ctx.lineTo(wCab * 0.46, my); ctx.stroke();
      }
      ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'cicatriz_luffy') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox2 - 8, -26); ctx.lineTo(ox2 + 10, -24); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'cicatriz_zoro') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ox1 - 6, -62); ctx.lineTo(ox1 + 6, -26); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'marca_testa') {
      ctx.fillStyle = '#991b1b';
      ctx.beginPath(); ctx.arc(-wCab * 0.28, -78, 11, 0, Math.PI * 2); ctx.fill();
    } else if (ficha.detalheRosto === 'sardas') {
      ctx.fillStyle = '#78350f';
      [-26, -18, 22, 30].forEach(sx => { ctx.beginPath(); ctx.arc(sx * fatorPerfil, -24, 2.5, 0, Math.PI * 2); ctx.fill(); });
    } else if (ficha.detalheRosto === 'bambu') {
      ctx.fillStyle = '#16a34a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(-24 * fatorPerfil, -16, 68 * fatorPerfil, 16, 6); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 6;
    }

    if (expressao === 'choque') {
      ctx.moveTo(ox1 - 14, -76); ctx.lineTo(ox1 + 12, -70); ctx.moveTo(ox2 + 14, -76); ctx.lineTo(ox2 - 12, -70);
    } else {
      ctx.moveTo(ox1 - 14, -68); ctx.lineTo(ox1 + 14, -72); ctx.moveTo(ox2 + 14, -68); ctx.lineTo(ox2 - 14, -72);
    }
    ctx.stroke();

    // Boca
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    if (personagemFalando && Math.sin(t * 20) > -0.2) {
      ctx.ellipse(10 * fatorPerfil, -8, 16 * fatorPerfil, 10 + Math.abs(Math.sin(t * 20)) * 12, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else     // Detalhes faciais da Biblioteca de Animes
    if (ficha.detalheRosto === 'venda_preta') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-wCab / 2 - 2, -62, wCab + 4, 34);
    } else if (ficha.detalheRosto === 'nariz_azul') {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath(); ctx.arc(10 * fatorPerfil, -28, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (ficha.detalheRosto === 'bigodes_raposa') {
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
      for (let m = 0; m < 3; m++) {
        const my = -24 + m * 7;
        ctx.beginPath(); ctx.moveTo(-wCab * 0.42, my); ctx.lineTo(-wCab * 0.22, my + 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wCab * 0.26, my + 2); ctx.lineTo(wCab * 0.46, my); ctx.stroke();
      }
      ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'cicatriz_luffy') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox2 - 8, -26); ctx.lineTo(ox2 + 10, -24); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'cicatriz_zoro') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ox1 - 6, -62); ctx.lineTo(ox1 + 6, -26); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'marca_testa') {
      ctx.fillStyle = '#991b1b';
      ctx.beginPath(); ctx.arc(-wCab * 0.28, -78, 11, 0, Math.PI * 2); ctx.fill();
    } else if (ficha.detalheRosto === 'sardas') {
      ctx.fillStyle = '#78350f';
      [-26, -18, 22, 30].forEach(sx => { ctx.beginPath(); ctx.arc(sx * fatorPerfil, -24, 2.5, 0, Math.PI * 2); ctx.fill(); });
    } else if (ficha.detalheRosto === 'bambu') {
      ctx.fillStyle = '#16a34a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(-24 * fatorPerfil, -16, 68 * fatorPerfil, 16, 6); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 6;
    }

    if (expressao === 'choque') {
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

        // Detalhes faciais da Biblioteca de Animes
    if (ficha.detalheRosto === 'venda_preta') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-wCab / 2 - 2, -62, wCab + 4, 34);
    } else if (ficha.detalheRosto === 'nariz_azul') {
      ctx.fillStyle = '#0284c7';
      ctx.beginPath(); ctx.arc(10 * fatorPerfil, -28, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (ficha.detalheRosto === 'bigodes_raposa') {
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
      for (let m = 0; m < 3; m++) {
        const my = -24 + m * 7;
        ctx.beginPath(); ctx.moveTo(-wCab * 0.42, my); ctx.lineTo(-wCab * 0.22, my + 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wCab * 0.26, my + 2); ctx.lineTo(wCab * 0.46, my); ctx.stroke();
      }
      ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'cicatriz_luffy') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox2 - 8, -26); ctx.lineTo(ox2 + 10, -24); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'cicatriz_zoro') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ox1 - 6, -62); ctx.lineTo(ox1 + 6, -26); ctx.stroke();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 6;
    } else if (ficha.detalheRosto === 'marca_testa') {
      ctx.fillStyle = '#991b1b';
      ctx.beginPath(); ctx.arc(-wCab * 0.28, -78, 11, 0, Math.PI * 2); ctx.fill();
    } else if (ficha.detalheRosto === 'sardas') {
      ctx.fillStyle = '#78350f';
      [-26, -18, 22, 30].forEach(sx => { ctx.beginPath(); ctx.arc(sx * fatorPerfil, -24, 2.5, 0, Math.PI * 2); ctx.fill(); });
    } else if (ficha.detalheRosto === 'bambu') {
      ctx.fillStyle = '#16a34a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(-24 * fatorPerfil, -16, 68 * fatorPerfil, 16, 6); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 6;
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
    ctx.fillText(`FASE ${hud.fase || 1}  â€¢  $${moedas}`, W * 0.90, H * 0.090);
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
    vin.addColorStop(1, 'rgba(0,0,0,0.42)');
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