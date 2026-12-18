# sh historias/120-samuel-ouve/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [120] os herdados de 116/115 mapeados para os planos desta história (o close = o menino no 28; o par = o menino e Eli no 27; Eli de perto = 29/30; o objeto-chave = a
#   lâmpada do 06) e os NOVOS [120] no fim (a voz, o juízo, o sentar no catre, a porta, o "cresce", o chamado), cada um NO LIMITE
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/120-samuel-ouve
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 62 62.4 samuel cortado
citado 23.5 23.9 citado
antebracoX 62 62.4 EM X
quadril 62 62.4 QUADRIL
cotoveloVira 62.1 62.6 COTOVELO
piscaChave 62.1 62.35 PISCA
fala 62 62.4 FALA com olhos
brilho 64 64.7 brilho
brilhoCorte 60.9 61.5 BRILHO salta
cabecaFora 5.5 5.9 cabeça fora
palmaVertical 62 62.4 PALMA VERTICAL
fatia 59.4 59.8 FATIA
maosDadas 59.4 59.8 MÃOS de
maoCabeca 59.4 59.8 na cabeça de
bracoT 62 62.4 BRAÇO EM T
grupoPouco 59.4 59.8 GRUPO
ceuFaixa 70.5 70.9 céu cinza
palmaBarba 62 62.4 PALMA de
altZero 62 62.4 _alt = 0
figRosto 59.4 59.8 FIGURANTE eli
jumpCut 65.6 66.1 JUMP CUT
maoCai 60.9 61.5 ERGUIDA cai
poseSalta 61.1 61.5 POSE salta
surge 58.6 59.3 SURGE
citadoEscondido 57.75 58.1 CITADO samuel
bracoEnganchado 59.4 59.8 braços enganchados
peitoBaixo 62.8 63.2 MÃO NO PEITO de samuel baixa
rostoFig 59.4 59.8 ROSTO de eli
translucido 59.4 59.8 TRANSLÚCIDO
tinge 62.4 63.3 COR DO ROSTO de samuel
tingeCorte 61 61.4 COR DO ROSTO de samuel
maoBarba 62 62.4 da própria cabeça
cabeca12 59.4 59.8 CABEÇAS DESENHADAS
rostoTodos 59.4 59.8 todos os cartões
objCortado 12 12.4 OBJETO-CHAVE
olhar 57.7 58.3 OLHAR
sentado 57 57.4 SENTADO
figuraLuz 62 62.4 FIGURA DE LUZ
letra 62 62.4 TRAÇOS
maoMeio 62.2 62.8 regra 197
gotaAntes 62 62.4 antes da concha
darSalta 62 62.3 SALTA
receberSemConcha 62 62.5 concha
luzAntes 59.4 59.8 LUZ DIVINA fora
bebeVinho 59.4 59.8 BEBE o vinho
rubor 59.4 59.8 CORADO
caliceAlto 59.4 59.8 CÁLICE de samuel acima
semJato 59.4 59.8 FONTE sem
jatoLonge 59.4 59.8 JATO não termina
jatoSemConcha 59.4 59.8 CONCHA
bebeLonge 59.4 59.8 BEBER: a mão de samuel longe
bebeSeco 59.4 59.8 sem ÁGUA
gotaRosto 59.4 59.8 GOTA d'água no rosto
vendMoeda 59.4 59.8 VENDEDOR com as moedas
moedaSome 59.4 59.8 MOEDAS sumiram
semRecusa 59.4 59.8 RECUSA sem a palma
naoQueixo 59.4 59.8 QUEIXO
cestoCheio 59.4 59.8 CESTO VAZIO fora
cestoSorri 59.4 59.8 CESTO VAZIO com sorriso
ouveVira 59.4 59.8 OUVIR: samuel não olha
ouveReto 59.4 59.8 OUVIR: samuel sem erguer
almaSem 64 64.4 ALMA: o brilho
almaFrente 64 64.4 BRILHO DA ALMA
comeLonge 62 62.1 COME: o pão de samuel longe
semMordida 62.1 62.5 COME: o pão de samuel sem a MORDIDA
gotasReta 62 62.4 FILA RETA
barbaPerto 59.4 59.8 contorno da própria cabeça
gola 62.8 63.2 GOLA
gotaDisco 62 62.4 DISCO
bocaAntiga 59.4 59.8 contorno da própria cabeça
migalhaBoca 59.6 60 MIGALHAS caindo
arestaTorre 1 1.4 ARESTA
paoQueixo 59.4 59.8 encosta no queixo
semSolas 1 1.4 sem o marcador
ajoelhaBaixo 55.5 55.9 35°
ajoelhaSalta 1 1.5 AJOELHA de samuel SALTA
sentadoFrente 55.5 55.9 SENTADO
bordaV10 59.4 59.8 (< 5%: nomeado
cabeloMao 64.0 64.4 da própria cabeça/barba
maoEncosta 59.4 59.8 encostando
arestaPorta 64.0 64.4 ARESTA
clamorSorri 64 64.4 SORRISO
clamorErgue 64 64.4 ERGUIDO acima
silencioFala 62 62.4 SILÊNCIO: samuel falando
empurra 59.4 59.8 MANDA EMBORA
feSemSorriso 62 62.4 FÉ: samuel sem sorriso
altVisivel 59.4 59.8 ALTURA VISÍVEL de samuel 24
pequenoReage 59.4 59.9 PEQUENO REAGE: eli
bronca 64 64.4 BRONCA
festaSemSorriso 59.5 59.9 FESTA: eli sem sorriso
festaMaoAlta 59.5 59.9 FESTA: mão de eli erguida acima do ombro (v 454
semGracaSorri 59.4 59.8 SEM GRAÇA: samuel sorrindo
semGracaErgue 59.4 59.8 SEM GRAÇA: eli de cabeça
arrependeTriste 64.35 64.7 ARREPENDE: eli não ergue
arrependeAntes 63.7 63.95 antes do arrependimento
cochichoEncosta 76.0 76.4 encostadas (vão 1.9%
cochichoLonge 76.0 76.4 LONGE (vão 5.3%
molduraFora 62 62.4 MOLDURA dourada fora
portaFatiada 55.5 55.9 CENÁRIO FATIADO
virilha 61.9 62.4 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilhaJuntas 61.9 62.4 JUNTAS abaixo do cinto (virilha) por 2
virilha09 57 57.5 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
pupilaAlta 62 62.4 PUPILAS NO ALTO do olho de samuel (cima 0.31
luzCeuAntes 68.5 68.9 LUZ DIVINA fora
vozOrigem 40.5 40.9 topo da coluna DENTRO
vozSemPoca 40.5 40.9 SEM a poça
vozBorda 40.5 40.9 VOZ a 14.9%
vozFraca 40.5 40.9 CONTRASTE
vozCabeca 38.9 39.3 VOZ sobre a cabeça
juizoGente 44.0 44.4 JUÍZO com gente
juizoClarao 44.0 44.4 CLARÃO no juízo (a luz a 0.93
juizoVolta 51.6 52.2 VOLTA a crescer
levantaCurto 15.6 16.4 SE SENTA: o topo da cabeça sobe 14.5%
portaMao 54.3 54.7 PORTA se move com a mão a 2.6%
portaDentro 54.6 55.0 DENTRO do raio da folha
cresceJuntos 70.5 70.9 no mesmo quadro
cresceLonge 70.5 70.9 CRESCE: o corte
chamadoFraco 39.0 39.3 CHAMADO em 39.15
catreBorda 7.0 7.4 no CATRE a 4.9% da borda
citaCatre 7.7 7.85 CITADO eli (no catre)
catrePequeno 13.3 13.7 com 17.9% da altura
jumpCatre 46.0 46.8 JUMP CUT de catre:samuel
arestaPortaDentro 59.3 59.7 ARESTA da porta (batente) a 1.9%
contraluzFraca 78.5 78.9 CONTRASTE 39
olharFraco 72.5 72.9 OLHAR DESENHADO: a pupila de viz3 a 4.9
maoCintura 54.0 54.4 MÃO NA CINTURA: a mão direita de samuel que abre a porta em u 448, v 600 (148 px
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=58.0 TB=59.5 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de samuel no corte 26 eli chama → 27' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=17.55 TB=19.24 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de samuel'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v121/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
