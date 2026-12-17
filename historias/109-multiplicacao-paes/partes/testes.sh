# casos que PRECISAM falhar (um por regra da AUDIT): sh historias/109-multiplicacao-paes/partes/testes.sh
cd /Users/meu-box/Desktop/vídeos/motor
S=/Users/meu-box/Desktop/vídeos/motor/historias/109-multiplicacao-paes/partes
H=historias/109-multiplicacao-paes
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep "✗\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 15.0 15.5 jesus cortado
citado 25.6 26.1 citado
antebracoX 26.0 26.5 EM X
quadril 26.0 26.5 QUADRIL
piscaChave 15.2 15.6 PISCA
fala 26.0 26.5 FALA com olhos
brilho 25.8 26.8 rilho
brilhoCorte 28.4 29.0 BRILHO salta
cabecaFora 26.0 26.5 cabeça
palmaVertical 26.0 26.5 PALMA VERTICAL
bracoT 26.0 26.5 BRAÇO EM T
grupoPouco 19.8 20.3 GRUPO
ceuFaixa 15.0 15.5 céu cinza
altZero 15.0 15.5 _alt = 0
jumpCut 28.5 28.8 JUMP CUT
poseSalta 28.5 28.9 POSE salta
exprCorte 28.5 28.8 EXPRESSÃO
surge 18.6 19.4 SURGE
translucido 19.0 19.5 TRANSLÚCIDO
tinge 25.9 26.8 COR DO ROSTO de jesus
tingeCorte 28.5 28.8 COR DO ROSTO de jesus
cabecaDesenho 19.8 20.3 CABEÇAS DESENHADAS
rostoTodos 21.0 21.5 ROSTO de
cotoveloVira 15.4 15.9 COTOVELO
olharSem 13.3 14.1 OLHAR
dirInvertida 4.6 9.0 DIREÇÃO
semGrupo 19.8 20.2 palavra de grupo
meio 26.0 26.6 regra 197
keysBuraco 32.4 32.9 fora da KEYS_I
sentaFrente 46.5 47.0 de FRENTE
sentaBaixo 46.5 47.0 câmera a
banco 21.0 21.5 em banco
carta 21.0 21.5 carta
contaFalta 32.6 33.0 CONTA
contaSem 50.8 51.1 CONTA "cestos"
peixeFora 33.0 33.5 PEIXE fora
luzCedo 39.2 39.6 LUZ DIVINA fora
luzLonge 42.0 42.6 COLUNA de luz longe
curaFrente 17.2 17.8 LUZ DA CURA na FRENTE
curaFora 19.0 19.5 LUZ DA CURA fora
ferida 16.5 17.0 DOENTE com ferida
jesusBravo 26.0 26.5 raiva
preocupaRi 21.0 21.5 sorri preocupado
comeEmPe 54.0 54.5 come sem estar sentado
objPequeno 31.0 31.5 OBJETO DO VERBO
maoBarba 15.2 15.7 contorno da própria cabeça
juntasSemPao 26.0 26.6 JUNTAS
espX 51.0 51.5 BRAÇOS EM X
bordaD4 31.0 31.5 borda
maoEncosta 29.0 29.5 do contorno de
verboAlt 10.4 10.9 VERBO
ajSalta 37.5 37.8 RAMPA
comeLonge 48.10 48.22 COME
semMordida 48.3 48.5 MORDIDA
ajFrente 54.0 54.5 de FRENTE
sujeitoErrado 35.87 36.08 SUJEITO
tardeSemLuz 18.7 18.9 a luz não muda
insertZoom 43.2 43.5 sem desenho 2D
entregaSemDestino 43.75 44.05 DESTINO
entregaAtrasa 43.75 44.05 fora da palavra
insertPequeno 43.2 43.4 da tela (< 10%)
insertSolto 43.35 43.9 solta do pão
grupoMinimo 56.0 56.5 com mínimo
objNDC 31.0 31.5 mal medido
objFuncao 31.0 31.5 sem as malhas
olhosCima 41.5 42.0 PUPILAS
verboSemAcao 37.92 38.2 não começa na palavra
finalSemTodos 61.0 61.3 FINAL sem
maoQuadrilObjeto 44.3 44.8 OBJETO NO QUADRIL
entregaEscondida 44.3 44.7 escondido entre as mãos
insertSolto2 45.15 45.38 solta do pão
maoBarbaQueixo 44.3 44.8 CABELO/BARBA DESENHADOS
maoBarba285 44.3 44.8 CABELO/BARBA DESENHADOS
L
for n in partidaCurta partidaCam; do r=$(node $S/audit-teste2.mjs $H $n 4.56 9.0 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "PARTIDA" | cut -c1-150); echo "$n (audit.mjs) => ${r:-NÃO FALHOU}"; done
# [v110 rev6 · regra 140] CONTROLE da fronteira da V8b: a mão a ~3,2% da barba desenhada (queixo −0,45) PRECISA PASSAR (nenhum erro de CABELO/BARBA)
for n in maoBarba320; do r=$(node ferramentas/audit-teste.mjs $H $n 44.3 44.8 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "CABELO/BARBA DESENHADOS" | cut -c1-150); echo "$n (controle, precisa passar) => ${r:+ERRO: FALHOU: $r}${r:-PASSOU}"; done
