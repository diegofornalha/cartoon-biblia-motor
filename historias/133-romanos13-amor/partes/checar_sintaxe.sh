# sh partes/checar_sintaxe.sh : monta o main.js e confere a sintaxe (cópia .mjs no scratchpad do v134)
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v134; cd "/Users/meu-box/Desktop/vídeos/motor/historias/133-romanos13-amor" && python3 partes/montar.py >/dev/null && cp main.js $S/m.mjs && node --check $S/m.mjs && echo SINTAXE OK
