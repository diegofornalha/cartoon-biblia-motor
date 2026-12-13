# Manual da cena bíblica: Cartoon 3D

O vídeo é vertical (1080×1920) e conta uma passagem bíblica na voz da narração. Personagens 2D desenhados por código
(cartões com contorno grosso, cabeça de feijão) vivem num mundo three.js com toon shading. Tudo é feito por código: sem
modelo de imagem, sem banco de imagens, sem fotos.

A cena é o arquivo `cena.js` (contrato em `CONTRATO.md`; regras em `REGRAS-CURTAS.md`). Os exemplos que funcionam
estão em `exemplos/081-galatas5/cena.js` (praça, adereços passados de mão em mão, balança, lembrança) e
`exemplos/080-reis19/cena.js` (campo, bois e arado, manto, fogo). Copie a estrutura, não a história. Uma cena nova
começa de `modelo/`.

## 1. O visual (não muda)
- **Traço:** contorno ameixa `#241726` em tudo (personagens, adereços, cenário). Cores chapadas do toon de três tons.
- **Céu sempre colorido**, nunca cinza (regras 23/54): use os ambientes de `AMB` ou acrescente os seus. Transição
  entre tons opostos passa por uma parada clara (`mei`).
- **Brilho médio do quadro ≤ 215 e variação ≤ 30 em 0,5 s**, inclusive atravessando cortes (regra 15).
- **Sem texto, letras ou números** no vídeo (rolos e tábuas em branco ou com rabiscos ondulados).
- **Deus só como luz:** uma coluna que desce de FORA do quadro até uma poça no chão, atrás e ao lado de quem recebe;
  nunca um disco no quadro, nunca sobre a cabeça (regras 13/28/98/103/128).
- **Ninguém some ou aparece translúcido:** surge por escala dentro da luz (regra 14).
- **Lembrança/metáfora** com a moldura dourada presa à câmera (`moldura(true)`) e um ambiente de tom quente (regra 59).

## 2. A forma da história
1. **Abertura** em plano geral do lugar, com quem a frase cita entrando ou já no quadro (regra 6).
2. **O verbo de cada frase acontece na tela, na palavra:** quem o faz com ≥ 25% da altura; o momento-título com o
   protagonista ≥ 40% (regra 7). O objeto do verbo ocupa ≥ 10% e fica desobstruído (regra 8).
3. **Metáfora em objeto concreto** (canga, cesto, pão, balança) e não em símbolo abstrato.
4. **Contato de verdade:** o que passa de mão em mão viaja pela mão e chega a mãos em concha prontas antes da
   palavra (regras 16/32/97).
5. **Fecho** com todo mundo do lugar, nos mesmos lugares de antes (regra 156), e uma luz quente atrás do peito.

O vídeo termina 0,8 s depois da última palavra (`TL.DUR`).

## 3. Como trabalhar
1. **Leia o JSON de tempos** e marque, frase por frase, o verbo e a palavra em que ele acontece.
2. **Planos:** escreva a tabela `TL.planos([...])` primeiro, só com `ate`, `cena`, `foco`, `alt` e a câmera. Um
   plano tem ≥ 0,8 s; o corte cai entre frases, nunca dentro do verbo. Confira os enquadramentos com a auditoria.
3. **Elenco e lugares:** `elenco({...})` e um objeto de lugares fixos por cenário (`LA = { nome: [x, z] }`).
4. **A ação de cada plano**, presa à palavra (`TL.palavra('libertou')`), com transições de 0,3–0,5 s (nunca troca de
   pose por limiar: regra 2) e braços pelo alvo da mão (`reta`, `gesto`, `conchaDe`, `maoNo`).
5. **Regras próprias** em `extras`, cada uma com um caso em `teste` que PRECISA falhar.
6. `node tools/audit.mjs <cena>` até `OK`. Depois `tools/render.sh <cena> narracao.mp3 saida.mp4` e
   `node tools/med.mjs saida.mp4`. **Olhe o vídeo**: a auditoria não vê tudo.

## 4. Enquadramento e ritmo
- Meia-largura do quadro na distância `d`: `d × tan(fov/2) × 0,5625`. Quem a frase cita fica inteiro no 1º e no
  último quadro do plano; uma fatia na borda é pior que tirar a pessoa do quadro (`praca()` já tira).
- Close: `alt` 0,40, câmera a ~3,1–3,4 m, fov 34. Plano do verbo: `alt` 0,25, ~5–7 m, fov 36–40.
- Travessia ou partida: câmera FIXA e a pessoa cruza ≥ 1/3 da largura; passo ≥ 0,5 m/s (regras 10/38).
- Ajoelhado ou sentado no chão só com câmera alta em 3/4 (≥ 35°), senão em pé e inclinado (regra 1).
- Piscadas: nunca perto das palavras-chave (`TL.chaves`) nem logo depois do corte; a lib cuida disso se você usar
  `B()` e `troca()`.
