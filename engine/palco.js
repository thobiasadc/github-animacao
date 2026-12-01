(function () {
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d');
  const cacheImagens = {};

  const ELENCO_PADRAO = {
  "luffy":   { "nome": "Luffy",   "escalaBase": 1.00, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#dc2626", "calca": "#2563eb", "cabelo": "#111827", "acessorio": "chapeu_palha", "estiloRoupa": "regata_botoes", "detalheRosto": "cicatriz_luffy" },
  "zoro":    { "nome": "Zoro",    "escalaBase": 1.04, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#15803d", "calca": "#14532d", "cabelo": "#22c55e", "acessorio": "cabelo_espetado", "detalheRosto": "cicatriz_zoro" },
  "chopper": { "nome": "Chopper", "escalaBase": 0.76, "pele": "#d97706", "cabeca": "#d97706", "camisa": "#f472b6", "calca": "#92400e", "cabelo": "#ec4899", "acessorio": "cartola_rena", "detalheRosto": "nariz_azul" },
  "naruto":  { "nome": "Naruto",  "escalaBase": 1.00, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#f97316", "calca": "#ea580c", "cabelo": "#facc15", "acessorio": "bandana_loira", "detalheRosto": "bigodes_raposa" },
  "sasuke":  { "nome": "Sasuke",  "escalaBase": 1.00, "pele": "#fde6d8", "cabeca": "#fde6d8", "camisa": "#1e3a8a", "calca": "#e2e8f0", "cabelo": "#0f172a", "acessorio": "cabelo_sasuke" },
  "goku":    { "nome": "Goku",    "escalaBase": 1.05, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#ea580c", "calca": "#ea580c", "cabelo": "#0f172a", "acessorio": "cabelo_goku" },
  "vegeta":  { "nome": "Vegeta",  "escalaBase": 0.97, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#1d4ed8", "calca": "#1e3a8a", "cabelo": "#0f172a", "acessorio": "cabelo_vegeta" },
  "tanjiro": { "nome": "Tanjiro", "escalaBase": 0.98, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#10b981", "calca": "#0f172a", "cabelo": "#7f1d1d", "acessorio": "cabelo_espetado", "detalheRosto": "marca_testa", "padraoRoupa": "quadriculado" },
  "nezuko":  { "nome": "Nezuko",  "escalaBase": 0.88, "pele": "#fde6d8", "cabeca": "#fde6d8", "camisa": "#f472b6", "calca": "#3f2e21", "cabelo": "#0f172a", "acessorio": "cabelo_longo", "detalheRosto": "bambu" },
  "gojo":    { "nome": "Gojo",    "escalaBase": 1.08, "pele": "#fde6d8", "cabeca": "#fde6d8", "camisa": "#1e293b", "calca": "#0f172a", "cabelo": "#f8fafc", "acessorio": "cabelo_gojo", "detalheRosto": "venda_preta" },
  "saitama": { "nome": "Saitama", "escalaBase": 1.03, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#facc15", "calca": "#facc15", "cabelo": "#f8fafc", "acessorio": "careca_capa" },
  "deku":    { "nome": "Deku",    "escalaBase": 0.96, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#065f46", "calca": "#064e3b", "cabelo": "#15803d", "acessorio": "cabelo_espetado", "detalheRosto": "sardas" },
  "mae":     { "nome": "Mae",     "escalaBase": 1.04, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#14b8a6", "calca": "#4c1d95", "cabelo": "#78350f", "acessorio": "coque_oculos" },
  "avo":     { "nome": "Avo",     "escalaBase": 0.98, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#c084fc", "calca": "#581c87", "cabelo": "#e2e8f0", "acessorio": "coque_oculos" },
  "lobo":    { "nome": "Lobo",    "escalaBase": 1.05, "pele": "#94a3b8", "cabeca": "#94a3b8", "camisa": "#475569", "calca": "#334155", "cabelo": "#64748b", "acessorio": "orelhas_lobo", "olhoBrilho": "#facc15" },
  "cacador": { "nome": "Cacador", "escalaBase": 1.12, "pele": "#fdba74", "cabeca": "#fdba74", "camisa": "#991b1b", "calca": "#1c1917", "cabelo": "#451a03", "acessorio": "chapeu" },
  "rival":   { "nome": "Zoro",    "escalaBase": 1.04, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#15803d", "calca": "#14532d", "cabelo": "#22c55e", "acessorio": "cabelo_espetado", "detalheRosto": "cicatriz_zoro" },
  "bento":   { "nome": "Luffy",   "escalaBase": 1.00, "pele": "#f6c28b", "cabeca": "#f6c28b", "camisa": "#dc2626", "calca": "#2563eb", "cabelo": "#111827", "acessorio": "chapeu_palha", "estiloRoupa": "regata_botoes", "detalheRosto": "cicatriz_luffy" }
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

  // Desenha cenarios no estilo limpo e vibrante da referencia (paredes listradas, prateleiras, blocos 3D)
  function desenharCenario(W, H, tipo, scrollX, t) {
    const imgBg = carregarImagem(`${tipo}.png`);
    if (imgBg) { ctx.drawImage(imgBg, 0, 0, W, H); return; }

    if (tipo === 'sala' || tipo === 'cozinha') {
      // Parede roxa/lilÃ¡s (sala) ou creme (cozinha) com listras verticais suaves igual referencia
      ctx.fillStyle = tipo === 'sala' ? '#6d5dfc' : '#fef3c7';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = tipo === 'sala' ? 'rgba(255,255,255,0.08)' : 'rgba(245,158,11,0.09)';
      const wListra = W / 9;
      for (let i = 0; i < 9; i += 2) ctx.fillRect(i * wListra, 0, wListra, H * 0.74);

      // Prateleira com cubos e trofeu dourado
      ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.roundRect(W * 0.06, H * 0.24, W * 0.34, 18, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.roundRect(W * 0.25, H * 0.17, 36, 44, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(W * 0.10, H * 0.19, 34, 34); ctx.strokeRect(W * 0.10, H * 0.19, 34, 34);

      // Janela com ceu azul, nuvem e cortina
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(W * 0.56, H * 0.12, W * 0.36, H * 0.24);
      ctx.strokeRect(W * 0.56, H * 0.12, W * 0.36, H * 0.24);
      ctx.beginPath(); ctx.moveTo(W * 0.74, H * 0.12); ctx.lineTo(W * 0.74, H * 0.36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W * 0.56, H * 0.24); ctx.lineTo(W * 0.92, H * 0.24); ctx.stroke();

      // Chao + tapete redondo colorido
      ctx.fillStyle = tipo === 'sala' ? '#a855f7' : '#cbd5e1';
      ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.beginPath(); ctx.moveTo(0, H * 0.72); ctx.lineTo(W, H * 0.72); ctx.stroke();

      ctx.fillStyle = tipo === 'sala' ? '#34d399' : '#38bdf8';
      ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.83, W * 0.42, H * 0.08, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (tipo === 'lava' || tipo === 'torre') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#312e81'); g.addColorStop(0.65, '#991b1b'); g.addColorStop(1, '#f97316');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // Plataforma de pedra cinza com contorno forte + Lava laranja brilhante
      ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 6;
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, H * 0.68, W * 0.58, H * 0.32); ctx.strokeRect(-6, H * 0.68, W * 0.58 + 6, H * 0.34);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(W * 0.58, H * 0.72, W * 0.42, H * 0.28);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(W * 0.58, H * 0.72, W * 0.42, 16);
    } else if (tipo === 'floresta') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#090d16'); g.addColorStop(0.65, '#1e1b4b'); g.addColorStop(1, '#065f46');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(W * 0.78, H * 0.15, 44, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 5; i++) {
        const tx = ((i * 195 - scrollX * 0.5) % (W + 200) + (W + 200)) % (W + 200) - 100;
        ctx.fillStyle = '#047857'; ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(tx, H * 0.26); ctx.lineTo(tx - 70, H * 0.66); ctx.lineTo(tx + 70, H * 0.66); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#10b981'; ctx.fillRect(0, H * 0.72, W, H * 0.05);
      ctx.fillStyle = '#064e3b'; ctx.fillRect(0, H * 0.77, W, H * 0.23);
    } else {
      // Cenario Obby / Parkour dia com blocos 3D coloridos flutuantes
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#38bdf8'); g.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // Nuvens fofas
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 4;
      for (let c = 0; c < 3; c++) {
        const cx = ((c * 240 - scrollX * 0.25) % (W + 200) + (W + 200)) % (W + 200) - 100;
        ctx.beginPath(); ctx.roundRect(cx, H * (0.14 + c * 0.07), 120, 42, 21); ctx.fill(); ctx.stroke();
      }

      // Blocos 3D coloridos de parkour (igual referencia)
      const coresBlocos = ['#facc15', '#4ade80', '#f472b6', '#60a5fa'];
      for (let b = 0; b < 4; b++) {
        const bx = ((b * 185 - scrollX * 0.85) % (W + 180) + (W + 180)) % (W + 180) - 90;
        const by = H * (0.58 - (b % 2) * 0.07);
        ctx.fillStyle = coresBlocos[b]; ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.roundRect(bx, by, 105, 85, 14); ctx.fill(); ctx.stroke();
        // Brilho 3D na borda superior
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(bx + 10, by + 8, 85, 10);
      }

      // Chao quadriculado verde
      ctx.fillStyle = '#22c55e'; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = 3;
      const step = 68;
      for (let gx = -(scrollX % step); gx < W; gx += step) {
        ctx.strokeRect(gx, H * 0.72, step, step);
        ctx.strokeRect(gx, H * 0.72 + step, step, step);
      }
    }
  }

  // Desenha personagem no estilo exacto Vida de Bloco (cel-shading dividido ao meio, lingua rosa, ombros)
  function desenharAtor(opts) {
    const {
      tipo = 'luffy', sprite = null, x, y, chaoY, escala = 1, dir = 1,
      acao = 'parado', personagemFalando = false, expressao = 'normal',
      borracha = false, progB = 0, frame = 0, t = 0
    } = opts;

    const ficha = (window.ELENCO && window.ELENCO[tipo]) || ELENCO_PADRAO.luffy;
    const esc = escala * (ficha.escalaBase || 1);
    const corPele = ficha.pele || ficha.cabeca || '#f6c28b';

    // Sombra oval no chao
    const alturaDoChao = Math.max(0, chaoY - y);
    const fatorSombra = clamp(1 - alturaDoChao / 320, 0.35, 1);
    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x, chaoY + 188 * esc, 74 * esc * fatorSombra, 18 * esc * fatorSombra, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Fisica de Borracha do Luffy (bofetada, queda ou impacto estica o pescoco/cabeca e volta vibrando!)
    let esticaPescoco = 0;
    let inclinacaoBorracha = 0;
    let sx = 1.0, sy = 1.0, bobY = 0;

    const modoBorracha = borracha || acao === 'bofetada' || acao === 'queda';
    if (modoBorracha) {
      // Pulso elastico amortecido: estica rapido e ricocheteia como borracha
      const ciclo = Math.sin(t * 14) * Math.exp(-((t % 1.6) * 2.2));
      esticaPescoco = Math.abs(ciclo) * 95;
      inclinacaoBorracha = ciclo * 0.48;
      sx = 1.0 - Math.abs(ciclo) * 0.16;
      sy = 1.0 + Math.abs(ciclo) * 0.22;
    } else if (acao === 'correndo') {
      const imp = Math.abs(Math.sin(t * 15));
      bobY = -imp * 12;
      inclinacaoBorracha = 0.11;
    } else if (acao === 'andando') {
      bobY = -Math.abs(Math.sin(t * 10)) * 6;
      inclinacaoBorracha = 0.04;
    }

    const imgSprite = carregarImagem(sprite || `${tipo}.png`);
    if (imgSprite) {
      ctx.save();
      ctx.translate(x, y + bobY);
      ctx.scale(esc * dir * sx, esc * sy);
      ctx.drawImage(imgSprite, -110, -160, 220, 320);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.translate(x, y + bobY);
    ctx.scale(esc * dir * sx, esc * sy);
    ctx.strokeStyle = '#1e1b2e';
    ctx.lineWidth = 6.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const velPasso = acao === 'correndo' ? 15 : (acao === 'andando' ? 10 : 0);
    const ampPasso = acao === 'correndo' ? 0.62 : (acao === 'andando' ? 0.38 : 0);
    const passo = (acao === 'pulando' && alturaDoChao > 8) ? 0.55 : Math.sin(t * velPasso) * ampPasso;

    // 1. PERNAS + SAPATOS / SANDALIAS
    [-1, 1].forEach((lado, idx) => {
      const ang = idx === 0 ? -passo : passo;
      ctx.save();
      ctx.translate(lado * 22, 120);
      ctx.rotate(ang);
      // Calca / Bermuda
      ctx.fillStyle = ficha.calca;
      ctx.beginPath(); ctx.roundRect(-18, 0, 36, 46, 10); ctx.fill(); ctx.stroke();
      if (tipo === 'luffy') {
        // Barra branca peluda da bermuda do Luffy + canela a mostra + sandalia
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-18, 36, 36, 10); ctx.strokeRect(-18, 36, 36, 10);
        ctx.fillStyle = corPele;
        ctx.fillRect(-14, 46, 28, 22); ctx.strokeRect(-14, 46, 28, 22);
        ctx.fillStyle = '#d97706';
        ctx.beginPath(); ctx.roundRect(-20, 64, 42, 14, 7); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = ficha.calca;
        ctx.beginPath(); ctx.roundRect(-17, 36, 34, 34, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#334155';
        ctx.beginPath(); ctx.roundRect(-20, 64, 42, 14, 7); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });

    // 2. BRACOS (Para o Luffy: ombros e bracos de pele a mostra! Para outros: manga da camisa)
    const corBraco = ficha.estiloRoupa === 'regata_botoes' ? corPele : ficha.camisa;
    [-1, 1].forEach((lado, idx) => {
      const angBraco = idx === 0 ? passo * 0.85 : -passo * 0.85;
      ctx.save();
      ctx.translate(lado * 66, 38);
      ctx.rotate(angBraco + (modoBorracha ? lado * 0.6 : 0));
      // Ombro arredondado estilo Vida de Bloco
      ctx.fillStyle = corBraco;
      ctx.beginPath(); ctx.arc(0, 8, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Antebraco + Mao
      ctx.beginPath(); ctx.roundRect(-15, 10, 30, 66, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = corPele;
      ctx.beginPath(); ctx.arc(0, 74, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    });

    // 3. TRONCO (Com regatinha vermelha aberta + peito + botoes amarelos para o Luffy!)
    ctx.fillStyle = ficha.camisa;
    ctx.beginPath(); ctx.roundRect(-56, 26, 112, 102, 18); ctx.fill();
    // Cel-shading: metade direita do tronco levemente sombreada igual referencia
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.beginPath(); ctx.roundRect(0, 26, 56, 102, [0, 18, 18, 0]); ctx.fill();
    ctx.stroke();

    if (ficha.estiloRoupa === 'regata_botoes') {
      // Peito a mostra no centro da regatinha vermelha + Botoes amarelos
      ctx.fillStyle = corPele;
      ctx.beginPath(); ctx.roundRect(-16, 28, 32, 96, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#facc15';
      [48, 76, 104].forEach(by => {
        ctx.beginPath(); ctx.arc(0, by, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (ficha.padraoRoupa === 'quadriculado') {
      ctx.save(); ctx.clip(); ctx.fillStyle = '#0f172a';
      for (let qx = -56; qx < 56; qx += 28) {
        for (let qy = 26; qy < 128; qy += 28) {
          if (((Math.abs(qx) + qy) / 28) % 2 === 0) ctx.fillRect(qx, qy, 14, 14);
        }
      }
      ctx.restore();
    }

    // 4. PESCOCO DE BORRACHA (Estica quando leva bofetada ou queda!)
    if (esticaPescoco > 2) {
      ctx.fillStyle = corPele;
      ctx.beginPath();
      ctx.roundRect(-18, 26 - esticaPescoco, 36, esticaPescoco + 12, 10);
      ctx.fill(); ctx.stroke();
    }

    // 5. CABECA SQUIRCLE + CEL-SHADING DIVIDIDO AO MEIO
    ctx.save();
    ctx.translate(0, -esticaPescoco);
    ctx.rotate(inclinacaoBorracha);

    ctx.fillStyle = corPele;
    ctx.beginPath(); ctx.roundRect(-72, -112, 144, 136, 26); ctx.fill();
    // Sombra vertical caracteristica do Vida de Bloco na metade direita do rosto
    ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
    ctx.beginPath(); ctx.roundRect(0, -112, 72, 136, [0, 26, 26, 0]); ctx.fill();
    ctx.stroke();

    // Bochechas rosadas suaves
    ctx.fillStyle = 'rgba(244, 63, 94, 0.28)';
    ctx.beginPath(); ctx.ellipse(-44, -24, 13, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(44, -24, 13, 8, 0, 0, Math.PI * 2); ctx.fill();

    // 6. CABELOS E CHAPEU DE PALHA (Luffy)
    ctx.fillStyle = ficha.cabelo;
    if (ficha.acessorio === 'chapeu_palha') {
      // Cabelo preto baguncado saindo por baixo do chapeu
      ctx.beginPath();
      ctx.moveTo(-74, -76); ctx.lineTo(-82, -52); ctx.lineTo(-64, -64);
      ctx.lineTo(-42, -56); ctx.lineTo(-20, -68); ctx.lineTo(0, -54);
      ctx.lineTo(22, -68); ctx.lineTo(44, -56); ctx.lineTo(66, -64);
      ctx.lineTo(82, -52); ctx.lineTo(74, -76);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Copa arredondada do chapeu de palha
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(0, -96, 62, Math.PI, 0); ctx.fill(); ctx.stroke();
      // Faixa vermelha
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-62, -108, 124, 14); ctx.strokeRect(-62, -108, 124, 14);
      // Aba larga do chapeu
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.roundRect(-98, -98, 196, 16, 8); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cartola_rena') {
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-46, -106); ctx.lineTo(-68, -148); ctx.moveTo(46, -106); ctx.lineTo(68, -148);
      ctx.stroke();
      ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 6.5;
      ctx.fillStyle = '#ec4899';
      ctx.beginPath(); ctx.roundRect(-48, -162, 96, 56, 12); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-72, -114, 144, 18, 9); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'coque_oculos') {
      ctx.beginPath(); ctx.arc(-48, -124, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-74, -116, 148, 38, 18); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'cabelo_espetado') {
      ctx.beginPath();
      ctx.moveTo(-74, -84); ctx.lineTo(-78, -134); ctx.lineTo(-32, -112);
      ctx.lineTo(0, -148); ctx.lineTo(32, -112);
      ctx.lineTo(78, -132); ctx.lineTo(74, -84);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (ficha.acessorio === 'bandana_loira') {
      ctx.beginPath();
      ctx.moveTo(-74, -86); ctx.lineTo(-82, -138); ctx.lineTo(-28, -114);
      ctx.lineTo(0, -150); ctx.lineTo(28, -114);
      ctx.lineTo(82, -138); ctx.lineTo(74, -86);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1d4ed8'; ctx.fillRect(-74, -98, 148, 22); ctx.strokeRect(-74, -98, 148, 22);
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-30, -95, 60, 16); ctx.strokeRect(-30, -95, 60, 16);
    } else {
      ctx.beginPath(); ctx.roundRect(-74, -116, 148, 36, 16); ctx.fill(); ctx.stroke();
    }

    // 7. OLHOS GRANDES EXPRESSIVOS ESTILO VIDA DE BLOCO (com brilho, lagrimas, estrelas ou > <)
    const piscando = (frame % 90) < 3;
    const ox1 = -28, ox2 = 28, oy = -42;

    if (expressao === 'dor' || modoBorracha) {
      // Olhos apertados em > < igual referencia quando leva pancada!
      ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(ox1 - 14, oy - 12); ctx.lineTo(ox1 + 10, oy); ctx.lineTo(ox1 - 14, oy + 12);
      ctx.moveTo(ox2 + 14, oy - 12); ctx.lineTo(ox2 - 10, oy); ctx.lineTo(ox2 + 14, oy + 12);
      ctx.stroke();
    } else if (expressao === 'estrelas') {
      // Olhos de estrela brilhante
      [ox1, ox2].forEach(ox => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ox, oy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#facc15';
        ctx.beginPath(); ctx.arc(ox, oy, 11, 0, Math.PI * 2); ctx.fill();
      });
    } else if (piscando) {
      ctx.fillStyle = '#1e1b2e';
      ctx.fillRect(ox1 - 14, oy - 3, 28, 6);
      ctx.fillRect(ox2 - 14, oy - 3, 28, 6);
    } else {
      // Olho branco grande com pupila e ponto de luz
      const rOlho = expressao === 'choque' ? 21 : 17;
      [ox1, ox2].forEach(ox => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ox, oy, rOlho, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e1b2e';
        ctx.beginPath(); ctx.arc(ox + 3, oy, rOlho * 0.52, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ox + 6, oy - 5, 4, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Rios de lagrimas estilo cartoon quando em choque ou dor
    if (expressao === 'chorando' || (expressao === 'choque' && modoBorracha)) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.fillRect(ox1 - 12, oy + 12, 24, 54);
      ctx.fillRect(ox2 - 12, oy + 12, 24, 54);
    }

    // Cicatriz do Luffy abaixo do olho
    if (ficha.detalheRosto === 'cicatriz_luffy') {
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(ox2 - 10, oy + 22); ctx.lineTo(ox2 + 12, oy + 24); ctx.stroke();
      ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 6.5;
    }

    // Sobrancelhas + Veia de raiva (ðŸ’¢)
    ctx.beginPath();
    if (expressao === 'bravo') {
      ctx.moveTo(ox1 - 16, oy - 28); ctx.lineTo(ox1 + 14, oy - 18);
      ctx.moveTo(ox2 + 16, oy - 28); ctx.lineTo(ox2 - 14, oy - 18);
      ctx.stroke();
      // Veia de raiva vermelha na testa
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(46, -86); ctx.lineTo(38, -78); ctx.lineTo(46, -70);
      ctx.moveTo(58, -86); ctx.lineTo(50, -78); ctx.lineTo(58, -70);
      ctx.stroke();
      ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 6.5;
    } else {
      ctx.moveTo(ox1 - 14, oy - 24); ctx.lineTo(ox1 + 14, oy - 28);
      ctx.moveTo(ox2 + 14, oy - 24); ctx.lineTo(ox2 - 14, oy - 28);
      ctx.stroke();
    }

    // 8. BOCA ESTILO VIDA DE BLOCO (Fundo escuro + Lingua rosa visivel!)
    if (personagemFalando || expressao === 'choque' || expressao === 'estrelas' || modoBorracha) {
      ctx.fillStyle = '#450a0a';
      ctx.beginPath();
      ctx.roundRect(-22, -12, 44, 30, 14);
      ctx.fill(); ctx.stroke();
      // Lingua rosa
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.ellipse(0, 10, 14, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (expressao === 'bravo') {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.roundRect(-24, -10, 48, 20, 8); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, -8, 20, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
    }

    // Gota de suor grande azul
    if (expressao === 'choque') {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(-56, -76); ctx.quadraticCurveTo(-68, -48, -56, -42); ctx.quadraticCurveTo(-44, -48, -56, -76);
      ctx.fill(); ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
  }

  // POV de maos segurando o celular/controle (igual cenas de jogo da referencia)
  // Nuvem de briga estilo desenho animado (fumaca girando + faiscas + objetos voando para cima)
  function desenharNuvemBriga(W, H, cx, cy, t) {
    ctx.save();
    ctx.translate(cx, cy);

    // 1. Objetos voando para o alto e girando (espada, chinelo, osso, estrela)
    const itens = [
      { cor: '#facc15', w: 34, h: 12, vel: 1.9, fase: 0.0, rot: 9 },
      { cor: '#38bdf8', w: 28, h: 18, vel: 2.3, fase: 0.35, rot: -11 },
      { cor: '#ef4444', w: 22, h: 22, vel: 2.1, fase: 0.70, rot: 13 }
    ];
    itens.forEach((it, idx) => {
      const ciclo = (t * it.vel + it.fase) % 1;
      const ix = (idx - 1) * 75 + Math.sin(ciclo * Math.PI) * (idx === 0 ? -45 : 45);
      const iy = -60 - Math.sin(ciclo * Math.PI) * (H * 0.28);
      ctx.save();
      ctx.translate(ix, iy);
      ctx.rotate(t * it.rot);
      ctx.fillStyle = it.cor;
      ctx.strokeStyle = '#1e1b2e';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-it.w / 2, -it.h / 2, it.w, it.h, 6);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    });

    // 2. Nuvens de poeira/fumaca pulsando em circulo
    const nuvens = [
      { dx: -68, dy: 12, r: 58, fase: 0 },
      { dx: 68,  dy: 16, r: 62, fase: 1.5 },
      { dx: 0,   dy: -38, r: 66, fase: 3.0 },
      { dx: -42, dy: -22, r: 52, fase: 4.2 },
      { dx: 46,  dy: -18, r: 54, fase: 5.1 },
      { dx: 0,   dy: 22,  r: 72, fase: 2.1 }
    ];
    nuvens.forEach(nv => {
      const pulso = 1 + Math.sin(t * 14 + nv.fase) * 0.14;
      const ox = nv.dx + Math.cos(t * 10 + nv.fase) * 12;
      const oy = nv.dy + Math.sin(t * 10 + nv.fase) * 10;
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#1e1b2e';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(ox, oy, nv.r * pulso, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    });

    // 3. Faiscas e onomatopeias de impacto piscando na nuvem
    const angSpark = t * 12;
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 5;
    for (let s = 0; s < 6; s++) {
      const a = angSpark + (s * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 85, Math.sin(a) * 65);
      ctx.lineTo(Math.cos(a) * 118, Math.sin(a) * 92);
      ctx.stroke();
    }

    ctx.restore();
  }

  function desenharPOVMaos(W, H, t) {
    ctx.save();
    ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 6;
    // Aparelho no centro
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(W * 0.14, H * 0.30, W * 0.72, H * 0.34, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(W * 0.18, H * 0.33, W * 0.64, H * 0.28);
    // Botao verde PULAR dentro da tela
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.roundRect(W * 0.56, H * 0.48, W * 0.20, H * 0.08, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.round(W * 0.032)}px system-ui, sans-serif`; ctx.textAlign = 'center';
    ctx.fillText('PULAR', W * 0.66, H * 0.53);

    // Polegares apertando os botoes
    const aperto = Math.sin(t * 16) * 8;
    ctx.fillStyle = '#f6c28b';
    ctx.beginPath(); ctx.roundRect(W * 0.12, H * 0.48 + aperto, 44, 150, 22); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(W * 0.78, H * 0.48 - aperto, 44, 150, 22); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // Placa de impacto estilo HQ/Roblox ("CENA 1", "QUEDAS 20", "CARÃƒO!")
  function desenharPlacaImpacto(W, H, texto) {
    if (!texto) return;
    ctx.save();
    ctx.translate(W * 0.5, H * 0.18);
    ctx.rotate(-0.04);
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#1e1b2e'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(-W * 0.34, -36, W * 0.68, 72, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.font = `900 ${Math.round(W * 0.068)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.lineWidth = 8; ctx.strokeStyle = '#1e1b2e';
    ctx.strokeText(texto.toUpperCase(), 0, 14);
    ctx.fillText(texto.toUpperCase(), 0, 14);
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

    // Cortes rapidos a cada ~1.5s dentro do bloco (Close gigante no rosto -> Plano aberto -> Close reacao)
    const modoCam = meta.camera || 'close_depois_acao';
    let camZoom = 1.0, camX = W * 0.5, camY = H * 0.5;
    if (modoCam === 'close') {
      camZoom = 1.88; camY = H * 0.42;
    } else if (modoCam === 'close_depois_acao') {
      if (progB < 0.38) { camZoom = 1.88; camY = H * 0.42; }
      else if (progB < 0.80) { camZoom = 1.02; camY = H * 0.50; }
      else { camZoom = 1.75; camY = H * 0.42; }
    } else if (modoCam === 'acao_depois_close') {
      if (progB < 0.58) { camZoom = 1.02; camY = H * 0.50; }
      else { camZoom = 1.88; camY = H * 0.42; }
    }

    const emClose = camZoom > 1.4;
    const cenarioAtual = meta.cenario || 'sala';
    // Protagonista padrao SEMPRE sera o Luffy se nao for informado outro!
    const atorPrincipal = meta.ator || 'luffy';

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(camZoom, camZoom);
    ctx.translate(-camX, -camY);

    const acaoBruta = meta.acao || 'parado';
    const velScroll = (!emClose && (acaoBruta === 'correndo' || acaoBruta === 'pulando')) ? 380 : 0;
    desenharCenario(W, H, cenarioAtual, t * velScroll, t);

    if (meta.briga_fumaca && !emClose) {
      const chaoY = H * 0.54;
      desenharNuvemBriga(W, H, W * 0.48, chaoY + 40, t);
      if (meta.luffy_entrando) {
        desenharAtor({
          tipo: 'luffy',
          x: W * 0.78,
          y: chaoY,
          chaoY,
          dir: -1,
          escala: s * 0.98,
          acao: 'correndo',
          expressao: 'choque',
          progB, frame, t
        });
      }
    } else if (meta.pov_maos && !emClose) {
      desenharPOVMaos(W, H, t);
    } else {
      const chaoY = H * 0.54;
      let saltoY = 0;
      if (!emClose && acaoBruta.includes('pulando')) {
        saltoY = Math.sin(clamp((progB - 0.15) / 0.55, 0, 1) * Math.PI) * (H * 0.20);
      }

      if (meta.rival) {
        desenharAtor({
          tipo: meta.rival,
          x: W * 0.28,
          y: chaoY,
          chaoY,
          escala: s * 0.96,
          acao: emClose ? 'parado' : (meta.acao_rival || 'parado'),
          personagemFalando: Boolean(meta.rival_fala && atual),
          expressao: meta.expressao_rival || 'bravo',
          frame, t
        });
      }

      desenharAtor({
        tipo: atorPrincipal,
        sprite: meta.sprite || null,
        x: meta.rival ? W * 0.66 : W * 0.50,
        y: chaoY - saltoY,
        chaoY,
        escala: s * 1.0,
        acao: emClose ? 'parado' : acaoBruta,
        borracha: Boolean(meta.borracha || acaoBruta === 'bofetada' || acaoBruta === 'queda'),
        personagemFalando: Boolean(meta.personagem_fala && atual),
        expressao: meta.expressao || 'normal',
        progB, frame, t
      });
    }

    ctx.restore();

    if (meta.placa && progB < 0.45) desenharPlacaImpacto(W, H, meta.placa);

    // Legenda de 3 palavras juntas com destaque colorido (igual referencia Vida de Bloco)
    const refIdx = idxAtual >= 0 ? idxAtual : palavras.findIndex(p => p === ultima);
    if (refIdx >= 0 && (t - palavras[refIdx].start) < 1.3) {
      const grupoIni = Math.floor(refIdx / 3) * 3;
      const grupo = palavras.slice(grupoIni, grupoIni + 3);
      ctx.save();
      const yLeg = H * 0.76;
      const fontNormal = Math.round(W * 0.068);
      const fontDestaque = Math.round(W * 0.088);

      // Mede largura total das 3 palavras para centralizar lado a lado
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
        ctx.lineWidth = Math.max(8, W * 0.018);
        ctx.strokeStyle = '#1e1b2e';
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
        const rTs = await fetch('timestamps.json');
        if (rTs.ok) window.TIMESTAMPS = await rTs.json(); else throw new Error();
      } catch (e) {
        try {
          const rRot = await fetch('roteiro.json');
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
      if (hud) hud.style.display = 'flex';
      let tocando = false, f = 0;
      if (btn) {
        btn.textContent = 'Play (com som)';
        btn.onclick = () => {
          tocando = !tocando; btn.textContent = tocando ? 'Pausar' : 'Play';
          if (tocando) { audio.currentTime = f / 60; audio.play().catch(() => {}); } else { audio.pause(); }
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