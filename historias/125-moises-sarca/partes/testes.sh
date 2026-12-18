# sh historias/125-moises-sarca/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [125] os herdados de 120/116/115 mapeados para os planos desta história (o close = Moisés no 29; o par = Jetro e Moisés no 02; o outro close de Moisés = 35; o
#   objeto-chave = a sarça do 06; o rebanho no 01 e no 19) e os NOVOS [125] no fim (a sarça, o fogo, o sinal, o "se irrita", as sandálias, o rosto coberto, a voz, a
#   visão do Egito, ninguém no fogo), cada um NO LIMITE
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/125-moises-sarca
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
keysBuraco 27.6 28.0 KEYS_I
cortado 58.9 59.3 moises cortado
citado 16.3 16.7 citado
antebracoX 58.9 59.3 EM X
quadril 58.9 59.3 QUADRIL
cotoveloVira 59.0 59.5 COTOVELO
piscaChave 59.0 59.25 PISCA
fala 58.9 59.3 FALA com olhos
brilho 70.0 70.7 brilho
brilhoCorte 56.9 57.5 BRILHO salta
cabecaFora 4.6 5.0 cabeça fora
palmaVertical 58.9 59.3 PALMA VERTICAL
fatia 3.4 3.8 FATIA
maosDadas 3.4 3.8 MÃOS de
maoCabeca 3.4 3.8 na cabeça de
bracoT 58.9 59.3 BRAÇO EM T
grupoPouco 3.4 3.8 GRUPO
ceuFaixa 46.0 46.4 céu cinza
palmaBarba 58.9 59.3 PALMA de
altZero 58.9 59.3 _alt = 0
figRosto 3.4 3.8 FIGURANTE moises
jumpCut 17.7 18.2 JUMP CUT
maoCai 3.6 4.3 ERGUIDA cai
poseSalta 57.2 57.6 POSE salta
surge 2.6 3.3 SURGE
citadoEscondido 16.3 16.7 CITADO moises
bracoEnganchado 3.4 3.8 braços enganchados
peitoBaixo 59.6 60.0 MÃO NO PEITO de moises baixa
rostoFig 3.4 3.8 ROSTO de jetro
translucido 3.4 3.8 TRANSLÚCIDO
tinge 59.0 59.9 COR DO ROSTO de moises
tingeCorte 57.1 57.5 COR DO ROSTO de moises
maoBarba 58.9 59.3 da própria cabeça
cabeca12 3.4 3.8 CABEÇAS DESENHADAS
rostoTodos 3.4 3.8 todos os cartões
objCortado 9.4 9.8 OBJETO-CHAVE
olhar 7.2 7.48 OLHAR
sentado 3.4 3.8 SENTADO
figuraLuz 58.9 59.3 FIGURA DE LUZ
letra 58.9 59.3 TRAÇOS
maoMeio 59.1 59.7 regra 197
gotaAntes 58.9 59.3 antes da concha
darSalta 58.9 59.2 SALTA
receberSemConcha 58.9 59.4 concha
luzAntes 3.4 3.8 LUZ DIVINA fora
bebeVinho 3.4 3.8 BEBE o vinho
rubor 3.4 3.8 CORADO
caliceAlto 3.4 3.8 CÁLICE de jetro acima
semJato 3.4 3.8 FONTE sem
jatoLonge 3.4 3.8 JATO não termina
jatoSemConcha 3.4 3.8 CONCHA
bebeLonge 3.4 3.8 BEBER: a mão de jetro longe
bebeSeco 3.4 3.8 sem ÁGUA
gotaRosto 3.4 3.8 GOTA d'água no rosto
vendMoeda 3.4 3.8 VENDEDOR com as moedas
moedaSome 3.4 3.8 MOEDAS sumiram
semRecusa 3.4 3.8 RECUSA sem a palma
naoQueixo 3.4 3.8 QUEIXO
cestoCheio 3.4 3.8 CESTO VAZIO fora
cestoSorri 3.4 3.8 CESTO VAZIO com sorriso
ouveVira 3.4 3.8 OUVIR: jetro não olha
ouveReto 3.4 3.8 OUVIR: jetro sem erguer
almaSem 70.0 70.4 ALMA: o brilho
almaFrente 70.0 70.4 BRILHO DA ALMA
comeLonge 58.9 59.0 COME: o pão de moises longe
semMordida 59.0 59.4 COME: o pão de moises sem a MORDIDA
gotasReta 58.9 59.3 FILA RETA
barbaPerto 3.4 3.8 contorno da própria cabeça
gola 59.6 60.0 GOLA
gotaDisco 58.9 59.3 DISCO
bocaAntiga 3.4 3.8 contorno da própria cabeça
migalhaBoca 3.5 3.9 MIGALHAS caindo
arestaTorre 1 1.4 ARESTA
paoQueixo 3.4 3.8 encosta no queixo
semSolas 1 1.4 sem o marcador
ajoelhaBaixo 58.9 59.3 35°
ajoelhaSalta 1 1.5 AJOELHA de moises SALTA
sentadoFrente 58.9 59.3 SENTADO
bordaV10 3.4 3.8 (< 5%: nomeado
cabeloMao 70.0 70.4 da própria cabeça/barba
maoEncosta 3.4 3.8 encostando
arestaPorta 70.0 70.4 ARESTA
clamorSorri 70.0 70.4 SORRISO
clamorErgue 70.0 70.4 ERGUIDO acima
silencioFala 58.9 59.3 SILÊNCIO: moises falando
empurra 3.4 3.8 MANDA EMBORA
feSemSorriso 58.9 59.3 FÉ: moises sem sorriso
altVisivel 3.4 3.8 ALTURA VISÍVEL de jetro 24
pequenoReage 3.3 3.8 PEQUENO REAGE: moises
bronca 70.0 70.4 BRONCA
festaSemSorriso 3.5 3.9 FESTA: moises sem sorriso
festaMaoAlta 3.5 3.9 FESTA: mão de moises erguida acima do ombro (v 454
semGracaSorri 3.4 3.8 SEM GRAÇA: jetro sorrindo
semGracaErgue 3.4 3.8 SEM GRAÇA: moises de cabeça
arrependeTriste 70.35 70.7 ARREPENDE: moises não ergue
arrependeAntes 69.7 69.95 antes do arrependimento
cochichoEncosta 3.4 3.8 encostadas (vão 1.9%
cochichoLonge 3.4 3.8 LONGE (vão 5.3%
molduraFora 58.9 59.3 MOLDURA dourada fora
portaFatiada 34.5 34.9 CENÁRIO FATIADO
virilha 58.9 59.3 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilhaJuntas 58.9 59.3 JUNTAS abaixo do cinto (virilha) por 2
virilha02 3.4 3.8 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
pupilaAlta 58.9 59.3 PUPILAS NO ALTO do olho de moises (cima 0.31
luzCeuAntes 58.9 59.3 LUZ DIVINA fora
rebanhoReta 1.0 1.4 REBANHO em FILA
rebanhoCurva 1.0 1.4 REBANHO em FILA
rebanhoColuna 1.0 1.4 REBANHO em COLUNA
rebanhoLinha3 1.0 1.4 REBANHO em LINHA de 3
rebanhoMoldura 34.5 34.9 menos de 5% da borda interna
bordaMoldura 67.5 67.9 INTERNA da moldura (< 5%
objChaveMoldura 31.5 31.9 OBJETO-CHAVE pilha a 4.9% da borda interna da moldura (< 5%)
tufoSome 9.4 9.8 SARÇA CONSUMIDA: 6 de 7
tufoCinza 9.4 9.8 g − max 11 < 12
fogoFraco 9.4 9.8 FOGO com CONTRASTE 39 < 40
chamaCabeca 16.5 16.9 (1.9% do contorno
fogoDisco 9.4 9.8 altura 1.59×
maoFraca 61.5 61.9 LUZ NA MÃO com CONTRASTE 39 < 40
cajFraco 62.25 62.6 CAJADO que brilha com CONTRASTE 39 < 40
sinalSemOrigem 61.2 61.45 SINAL na MÃO sem a ORIGEM
sinalDois 61.2 61.45 (2 à vista
sinalLonge 61.2 61.45 nenhum a ≤ 6% do alvo
cresceDemais 66.7 67.0 cresce 1.36×
recuaRaiva 66.6 67.0 RECUO de moises com cara de angry
recuaCurto 66.55 67.0 RECUA só 24 cm
calcado 25.0 25.4 MOISÉS CALÇADO
sandaliaMove 25.0 25.4 SANDÁLIAS sumiram
peitoDBaixo 18.85 19.0 MÃO NO PEITO (direita) de moises baixa: 0.66
peitoDFora 18.85 19.0 MÃO NO PEITO (direita) de moises fora do peito (u 366
chamadoFraco 16.45 16.55 a VOZ em 16.35
visaoRaiva 31.5 31.9 VISÃO: pub2 com cara de angry
visaoMaoAlta 31.5 31.9 VISÃO: a mão de pub2 acima do ombro
dentroFogo 20.0 20.4 moises DENTRO do fogo da sarça (< 0,9 m)
maoQueixo 28.5 28.9 COBRE O ROSTO: a mão
curvaRasa 28.5 28.9 baixa só 39 px
viraPouco 28.5 28.9 anda 11 px
curvaSarca 28.5 28.9 não se vira
cobreTomba 28.5 28.9 TOMBA de lado 5°
cobreInclina 28.5 28.9 inclina 13°
cobreSono 28.5 28.9 sem TEMOR: moises com 'reverente'
cobreSemSarca 28.5 28.9 sem a SARÇA acesa no quadro (a caixa dela em x 1.0
brilhoCeu 66.8 67.0 BRILHO NO CÉU acima do paredão: +26
nucaDisco 28.5 28.9 DISCO DA NUCA
nucaLimite 28.5 28.9 DISCO DA NUCA
bordaDura 44.0 44.4 BRILHO CORTADO PELO CHÃO
sobrancelhaV 31.5 31.9 com as sobrancelhas em V
maoNaSarca 65.9 66.1 % da sarça (< 5%
sandaliaTarde 22.2 22.5 sem as sandálias no quadro
sarcaCortada 16.5 16.9 OBJETO-CHAVE sarça
monteCortado 46.0 46.4 OBJETO-CHAVE monte
jumpCutObj 9.0 9.4 JUMP CUT do objeto-chave sarça
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=55.0 TB=56.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de moises no corte 27 te enviou → 28' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=5.6 TB=7.5 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de moises'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# [125] o rebanho SEM o corte das ovelhas fatiadas pela borda (rebanhoH() lê o TESTE): no 01 há 3 ovelhas cortadas, que PRECISAM acusar
r=$(TESTE=rebanhoCortado TA=0.0 TB=2.4 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 -i 'fatia\|cortad\|borda' | cut -c1-150); echo "rebanhoCortado => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v126/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
