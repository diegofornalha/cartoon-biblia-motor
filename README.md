# Motor "Cartoon 3D" (2.5D) — histórias bíblicas em vídeo vertical

Vídeos verticais (1080×1920) em que personagens 2D (cabeça de feijão, contorno grosso) vivem como cartões dentro de um mundo three.js com toon shading. Cada ação fica presa ao segundo da palavra na narração, a partir de um JSON de tempos por palavra.

## Estrutura
- `historias/NNN-nome/` — uma história por pasta: `index.html`, `main.js` (planos + `auditoria()`), `toon2.js` (desenho dos personagens) e o link `vendor`.
- `REGRAS-CURTAS.md` — as regras que já reprovaram vídeos. **Leia primeiro.**
- `LEIA-ME.md` — guia completo: contrato da página (`window.DUR`, `window.render(t)`, `window.READY`), poses, auditoria e lições de cada revisão.
- `audit.mjs` — roda a auditoria automática: `node audit.mjs historias/NNN-nome`.
- `render.sh` — `render.sh <historia> <audio.mp3> <saida.mp4>`: renderiza e junta o áudio, com trava de um render por vez.
- `ferramentas/med.mjs` — mede brilho (janela de 0,5 s) e faixas de céu num MP4: `node ferramentas/med.mjs video.mp4`.
- `vendor/` — three.js (licença MIT em `vendor/THREE-LICENSE`).

## Dependências
- Node.js, ffmpeg/ffprobe, python3.
- Renderizador **lemo-opuscar** (público): https://github.com/lemomo-ai/lemo-opuscar — o `render.sh` espera o clone em `~/.local/share/meu-bot-video/fontes/lemo-opuscar` (testado no commit `439b98a`).

## O que não está no repositório
- Áudios das narrações e vídeos renderizados (`*.mp3`, `*.mp4`) e as fotos de conferência (`stills/`, `out/`).

## Fluxo de cada vídeo
1. Construtor: transcrição → planos presos à palavra → `main.js` com `auditoria()` → auditoria zero erros (cada regra nova testada com um caso que precisa falhar) → render → conferência no MP4.
2. Revisor independente: olha o vídeo (não confia na auditoria), aponta problemas com tempo e correção.
3. Correções até a aprovação; as lições viram regras em `REGRAS-CURTAS.md`.
