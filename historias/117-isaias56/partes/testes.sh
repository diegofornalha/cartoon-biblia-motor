# sh historias/117-isaias56/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [117] os herdados de 115/110 mapeados para os planos desta história (o close = es1 no 12/13; o par de figuras = es1/es2 no 07; quem ajoelha/senta = pv2 no 05;
#   o objeto-chave = a oferta do 16) e os novos [117] NO LIMITE no fim da lista
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/117-isaias56
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 29.0 29.4 es1 cortado
citado 1.5 1.9 citado
antebracoX 29.0 29.4 EM X
quadril 29.0 29.4 QUADRIL
cotoveloVira 29.1 29.6 COTOVELO
piscaChave 31.8 32.0 PISCA
fala 29.0 29.4 FALA com olhos
brilho 46.0 46.7 brilho
brilhoCorte 12.2 12.6 BRILHO salta
cabecaFora 11.0 11.4 cabeça fora
palmaVertical 29.0 29.4 PALMA VERTICAL
fatia 15.6 16.0 FATIA
maosDadas 15.6 16.0 MÃOS de
maoCabeca 15.6 16.0 na cabeça de
bracoT 29.0 29.4 BRAÇO EM T
grupoPouco 7.3 7.7 GRUPO
ceuFaixa 48.4 48.8 céu cinza
palmaBarba 29.0 29.4 PALMA de
altZero 29.0 29.4 _alt = 0
figRosto 15.6 16.0 FIGURANTE es2
jumpCut 31.0 31.5 JUMP CUT
maoCai 30.9 31.4 ERGUIDA cai
poseSalta 31.0 31.4 POSE salta
surge 15.5 16.2 SURGE
citadoEscondido 1.5 1.9 CITADO pv1
bracoEnganchado 15.6 16.0 braços enganchados
peitoBaixo 8.6 9.0 MÃO NO PEITO de anc1 baixa
rostoFig 15.6 16.0 ROSTO de es2
translucido 15.6 16.0 TRANSLÚCIDO
tinge 10.5 11.4 COR DO ROSTO de pv2
tingeCorte 30.9 31.3 COR DO ROSTO de es1
maoBarba 29.0 29.4 da própria cabeça
cabeca12 15.6 16.0 CABEÇAS DESENHADAS
rostoTodos 15.6 16.0 todos os cartões
objCortado 39.0 39.4 OBJETO-CHAVE
olhar 13.9 14.3 OLHAR
sentado 1.0 1.4 SENTADO
figuraLuz 29.0 29.4 FIGURA DE LUZ
letra 29.0 29.4 TRAÇOS
maoMeio 29.1 29.7 regra 197
gotaAntes 29.0 29.4 antes da concha
darSalta 29.0 29.3 SALTA
receberSemConcha 29.0 29.5 concha
luzAntes 28.0 28.4 LUZ DIVINA num plano
bebeVinho 15.6 16.0 BEBE o vinho
rubor 15.6 16.0 CORADO
caliceAlto 15.6 16.0 CÁLICE de es1 acima
semJato 15.6 16.0 FONTE sem
jatoLonge 15.6 16.0 JATO não termina
jatoSemConcha 15.6 16.0 CONCHA
bebeLonge 15.6 16.0 BEBER: a mão de es1 longe
bebeSeco 15.6 16.0 sem ÁGUA
gotaRosto 15.6 16.0 GOTA d'água no rosto
vendMoeda 15.6 16.0 VENDEDOR com as moedas
moedaSome 15.6 16.0 MOEDAS sumiram
semRecusa 15.6 16.0 RECUSA sem a palma
naoQueixo 15.6 16.0 QUEIXO
cestoCheio 15.6 16.0 CESTO VAZIO fora
cestoSorri 15.6 16.0 CESTO VAZIO com sorriso
ouveVira 15.6 16.0 OUVIR: es1 não olha
ouveReto 15.6 16.0 OUVIR: es1 sem erguer
almaSem 10.8 11.2 ALMA: o brilho
almaFrente 10.8 11.2 BRILHO DA ALMA
moedaDupla 15.6 16.0 MOEDAS em dois donos
gotasReta 29.0 29.4 FILA RETA
barbaPerto 15.6 16.0 contorno da própria cabeça
gola 8.6 9.0 GOLA
keysBuraco 21.0 21.4 fora da KEYS_I
gotaDisco 29.0 29.4 DISCO
bocaAntiga 15.6 16.0 contorno da própria cabeça
migalhaBoca 15.8 16.2 MIGALHAS caindo
arestaTorre 9.5 9.9 ARESTA
paoQueixo 15.6 16.0 encosta no queixo
semSolas 11.0 11.4 sem o marcador
ajoelhaBaixo 11.0 11.4 35°
ajoelhaSalta 11.0 11.5 AJOELHA de pv2 SALTA
sentadoFrente 11.0 11.4 SENTADO
bordaV10 15.6 16.0 (< 5%: nomeado
maoEncosta 15.6 16.0 encostando
arestaPorta 1.0 1.4 ARESTA
clamorSorri 31.6 32.0 SORRISO
clamorErgue 31.6 32.0 ERGUIDO acima
silencioFala 29.0 29.4 SILÊNCIO: es1 falando
empurra 9.5 9.9 MANDA EMBORA
feSemSorriso 29.0 29.4 FÉ: es1 sem sorriso
altVisivel 4.5 4.9 ALTURA VISÍVEL de pv2 24
pequenoReage 13.4 14.0 PEQUENO REAGE: es4 muda (expressão/olhar/cabeça/braços) com 24
virilha 28.9 29.4 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilhaJuntas 28.9 29.4 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 29.0 29.4 PUPILAS NO ALTO do olho de es1 (cima 0.31
portaFatiada 36.5 36.9 CENÁRIO FATIADO
objetoCobreRosto 39.0 39.4 OBJETO de es1
estrangeiroIgual 23.0 23.4 ESTRANGEIROS IGUAIS: es2 e es4 com pele e manto quase iguais (Δpele 0, Δmanto 39
luzFraca 23.0 23.3 LUZ DO SENHOR que não se vê
feixeCabeca 7.8 8.0 FEIXE atrás da cabeça de pv1 (vão 0.9%
sabadoMao 21.6 22.0 SÁBADO: a mão direita de es3 ainda no trabalho depois de "guarda" (7.9%
sabadoAntes 20.8 21.1 SÁBADO: a mão esquerda de es3 fora do tampo antes de "guarda" (2.6%
sabadoEscondida 20.8 21.1 SÁBADO: a mão esquerda de es3 ESCONDIDA
sabadoX 20.8 21.1 SÁBADO: os braços DESENHADOS de es3 se cruzam/encostam (39 px
ofertaCruza 41.6 42.0 ALTAR: a coluna de luz CRUZA a oferta (vão 0.9
ofertaAntes 41.4 41.6 ALTAR: o feixe não chegou
colunaCinza 42.0 42.4 COLUNA de luz sem cor no material
colunaBranca 42.0 42.4 COLUNA de luz sem cor no eixo
colunaNeutra 42.0 42.4 COLUNA de luz com a borda
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=30.0 TB=32.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de es1 no corte 12' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=33.56 TB=36.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de es1'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
