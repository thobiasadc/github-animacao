# Diretor de Retenção e Engenharia de Animação por Código

## 1. Arquitetura Obrigatória
- Todo episódio fica em `episodios/epXX/` contendo `roteiro.json` e `cena.html`.
- A VOZ define o relógio do vídeo: `cena.html` deve ler `timestamps.json` e calcular tudo determinísticamente via `window.renderFrame(frame, fps)` (usando seed fixa para piscadas e partículas, sem `requestAnimationFrame` livre).
- Sempre gerar e inspecionar `contact_sheet.png` antes do render final.

## 2. Regras de Roteiro (Shorts 48s–57s)
- Conecte ideias usando "mas" e "portanto" (nunca "e depois").
- Use vírgulas no lugar de pontos finais excessivos e escreva números por extenso.
- PROIBIDO pedir inscrição no meio do Short. Feche com CTA de comentário de 1 palavra integrado à história.
- Cada episódio deve ter história, conflito e desfecho distintos, com personagens autorais e zero logotipos registrados de terceiros.

## 3. Direção Visual e Ritmo
- Quadro 1: abrir em CLOSE DE ROSTO (>=35% da altura da tela) com o gancho visível, 2 jump zooms e 2 trocas de expressão nos primeiros 2 segundos.
- Close de rosto presente em 35% a 45% da duração total.
- Densidade visual: 12 a 13 trocas visuais a cada 10 segundos (mudança >30% da tela via corte seco, jump zoom na sílaba tônica ou troca de pose).
- Quadros parados abaixo de 30% do vídeo (meta: 15% a 20%).
- Proibido texto centralizado parado, grades estáticas ou fade-in genérico.

## 4. Engenharia de Áudio
- SFX e trilha sintetizados por código (zero Content ID).
- Loudness final: -14 LUFS com True Peak <= -1.0 dBFS.
- Cama sonora entre falas: -3.5 dB a -5.8 dB abaixo da voz (silêncio máximo permitido: 0.15s).
