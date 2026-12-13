#!/bin/sh
# compatibilidade: o render agora mora em tools/render.sh (aceita o nome da história em historias/, exemplos/ ou cenas/, ou uma pasta)
exec "$(cd "$(dirname "$0")" && pwd)/tools/render.sh" "$@"
