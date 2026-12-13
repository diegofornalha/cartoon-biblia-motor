# Vídeo bíblico — histórias bíblicas em vídeo vertical, estilo "Cartoon 3D"

Vídeos verticais (1080×1920) em que personagens 2D (cabeça de feijão, contorno grosso) vivem como cartões dentro de um
mundo three.js com toon shading. Cada ação fica presa ao segundo da palavra na narração, a partir de um JSON de tempos
por palavra. Funciona de dois jeitos: como módulo do **meu-bot** (o Estúdio, em breve) e **direto pelo terminal**, com
o Claude Code ou à mão.

## Estrutura
- `lib/` — a biblioteca única: palco, céu e ambientes, cenário, elenco (cartões), braços e poses, rostos, câmera,
  adereços, efeitos de luz, a linha do tempo (`timeline.js`) e a auditoria com o contrato da página (`audit-page.js`).
- `CONTRATO.md` — como se escreve uma cena (`cena.js`). `MANUAL.md` — o visual, a forma da história e o passo a passo.
- `REGRAS-CURTAS.md` — as regras que já reprovaram vídeos. **Leia primeiro.** São a seção de regras do contrato.
- `exemplos/` — histórias aprovadas reescritas sobre a `lib/` (`081-galatas5`, `080-reis19`), com o JSON de tempos.
- `modelo/` — o ponto de partida de uma cena nova.
- `tools/` — `audit.mjs` (auditoria quadro a quadro), `render.sh` (render + áudio), `med.mjs` (brilho e céu no MP4).
- `tests/` — `npm test` (sem navegador) e `npm run test:integracao` (abre as páginas; precisa do lemo-opuscar).
- `historias/` — o acervo das 84 histórias no formato antigo (um `main.js` por história), como referência.
- `vendor/` — three.js (licença MIT em `vendor/THREE-LICENSE`).

## Rodar pelo terminal

### 1. Clonar
```sh
git clone https://github.com/diegofornalha/cartoon-biblia-motor meu-bot-video-biblia
cd meu-bot-video-biblia
npm test          # testes de unidade: só precisam do Node 20+
```

### 2. O renderizador (lemo-opuscar)
O render e a auditoria abrem a página com o [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), que fica FORA
deste repositório (é uma dependência externa, com a licença dele). Ele é procurado em `LEMO_DIR`; sem a variável, em
`~/.local/share/meu-bot-video/fontes/lemo-opuscar`.
```sh
export LEMO_DIR="$HOME/.local/share/meu-bot-video/fontes/lemo-opuscar"
git clone https://github.com/lemomo-ai/lemo-opuscar "$LEMO_DIR"
(cd "$LEMO_DIR" && git checkout 439b98a && npm install && node node_modules/playwright-core/cli.js install chromium-headless-shell)
```
Também precisa de `ffmpeg`/`ffprobe` e `python3` no PATH.

### 3. Conferir, renderizar e medir
```sh
node tools/audit.mjs exemplos/081-galatas5                      # quadro a quadro; termina em "OK" ou "TOTAL de quadros com problema"
node tools/audit.mjs exemplos/081-galatas5 --teste golpe --de 30 --ate 30.5   # um caso que PRECISA falhar
tools/render.sh exemplos/081-galatas5 narracao.mp3 saida.mp4    # um render por vez na máquina (trava em /tmp)
node tools/med.mjs saida.mp4                                      # brilho ≤ 215, variação ≤ 30 em 0,5 s, céu nunca cinza
```
`<cena>` é a pasta com `index.html`, ou só o nome dela dentro de `exemplos/`, `cenas/` ou `historias/`. Os áudios não
estão no repositório: use a sua narração (`NNN_slug.mp3`) com o JSON de tempos dela.

### 4. Uma história nova a partir de um áudio + JSON, à mão
```sh
cp -R modelo cenas/085-minha-historia
cp minha-narracao_timestamps.json cenas/085-minha-historia/tempos.json   # { title, timestamps: [{ word, start, end }] }
```
Depois, nessa pasta do repositório, abra o Claude Code e diga:

> leia CONTRATO.md e REGRAS-CURTAS.md e construa a cena para este áudio: cenas/085-minha-historia (narração em minha-narracao.mp3)

O agente escreve o `cena.js`, roda `node tools/audit.mjs cenas/085-minha-historia` até zero erros, renderiza com
`tools/render.sh` e mede com `tools/med.mjs`. Nenhuma ferramenta precisa do app: só Node, ffmpeg, python3 e o lemo-opuscar.

## Rodar pelo meu-bot
No meu-bot, em Módulos → "Importar pelo link", cole o link do repositório. O Estúdio (a próxima etapa deste trabalho)
vai rodar sozinho também: `MEU_BOT_VIDEO_DADOS=/tmp/x PORTA=8883 node server.mjs`.

**Fork:** o `id` e a `porta` do módulo ficam no `modulos.json` (que chega junto com o Estúdio). Num fork, troque os
dois ali para instalar a sua versão ao lado da original. Nenhum caminho do código depende do dono do repositório ou
da máquina: as pastas vêm de variáveis de ambiente (`LEMO_DIR`, `MEU_BOT_VIDEO_DADOS`, `RENDER_TRAVA`,
`RENDER_WORKERS`) com padrões que funcionam sem elas.

## Fluxo de cada vídeo
1. Construtor: JSON de tempos → planos presos à palavra → `cena.js` sobre a `lib/` → auditoria zero erros (cada regra
   nova testada com um caso que precisa falhar) → render → `med.mjs` no MP4.
2. Revisor independente: olha o vídeo (não confia na auditoria) e aponta problemas com tempo e correção.
3. Correções até a aprovação; as lições viram regras em `REGRAS-CURTAS.md`.

## Licenças e créditos
- Este repositório: **MIT** (`LICENSE`).
- three.js (`vendor/`): MIT, © three.js authors (`vendor/THREE-LICENSE`).
- [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), de Lemomo (LemoLab): usado como renderizador externo,
  nunca copiado para cá. Tem licença própria (o código é MIT; documentação e filmes têm outras licenças: veja o
  `LICENSE` dele).

Contribuições são bem-vindas, em português ou inglês: veja `CONTRIBUTING.md`.
