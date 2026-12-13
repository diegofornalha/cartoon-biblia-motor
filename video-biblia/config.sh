# O que os scripts do módulo dividem. O ID e a PORTA são os do modulos.json (o tests/modulos.test.mjs confere que batem).
# Num fork, troque os dois aqui E no modulos.json.
ID=video-biblia
PORTA=${PORTA_DE_TESTE:-8883}
PRODUTO=${MODULO_PRODUTO:-meu-bot-video-biblia}
# Os dados (projetos, entregas, as regras aprendidas) ficam fora da pasta do módulo: desligar ou atualizar nunca apaga.
DADOS=${MODULO_DADOS:-${MEU_BOT_VIDEO_DADOS:+$MEU_BOT_VIDEO_DADOS/biblia}}
DADOS=${DADOS:-$HOME/.local/share/meu-bot-video/biblia}
# O renderizador (externo, com a licença dele), fixado no commit testado.
LEMO_DIR=${LEMO_DIR:-$HOME/.local/share/meu-bot-video/fontes/lemo-opuscar}
LEMO_COMMIT=439b98a

# Para o serviço: primeiro o vigia (que subiria a página de novo), depois espera a porta soltar.
parar() {
  PIDF="$MODULO_DIR/servico.pid"
  if [ -f "$PIDF" ]; then kill "$(cat "$PIDF")" 2>/dev/null || true; rm -f "$PIDF"; fi
  i=0; while [ $i -lt 20 ] && porta_aberta; do sleep 0.25; i=$((i+1)); done
}
porta_aberta() { node -e 'require("net").connect(+process.argv[1],"127.0.0.1").on("connect",()=>process.exit(0)).on("error",()=>process.exit(1))' "$PORTA" 2>/dev/null; }
lemo_pronto() { [ -f "$LEMO_DIR/core/render/page.mjs" ] && [ -d "$LEMO_DIR/node_modules/playwright-core" ]; }
