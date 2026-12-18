# sh historias/129-mateus16-cruz/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   planos usados: 04 (Jesus de perto, 8,40–10,20), 11 (os três, 27,65–30,45), 07 (Pedro de perto, 16,50–19,55) e os planos próprios de cada regra nova
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/129-mateus16-cruz
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 9.00 9.40 jesus cortado
citado 0.10 0.50 citado
antebracoX 9.00 9.40 EM X
quadril 9.00 9.40 QUADRIL
cotoveloVira 31.30 31.90 COTOVELO
piscaChave 9.00 9.20 PISCA
fala 9.00 9.40 FALA com olhos
brilho 56.1 56.9 brilho
brilhoCorte 13.20 13.90 BRILHO salta
cabecaFora 33.20 33.50 cabeça fora
palmaVertical 9.00 9.40 PALMA VERTICAL
fatia 29.00 29.25 FATIA
maosDadas 29.00 29.25 MÃOS de
maoCabeca 29.00 29.25 na cabeça de
bracoT 9.00 9.40 BRAÇO EM T
grupoPouco 29.00 29.25 GRUPO
ceuFaixa 9.00 9.40 céu cinza
palmaBarba 9.00 9.40 PALMA de
altZero 9.00 9.40 _alt = 0
figRosto 29.00 29.25 FIGURANTE d3
jumpCut 27.20 28.10 JUMP CUT
maoCai 27.20 28.00 ERGUIDA cai
poseSalta 27.30 28.00 POSE salta
surge 27.70 28.30 SURGE
citadoEscondido 0.10 0.50 CITADO jesus
bracoEnganchado 29.00 29.25 braços enganchados
peitoBaixo 31.80 32.30 MÃO NO PEITO de jesus baixa
rostoFig 29.00 29.25 ROSTO de d3
translucido 29.00 29.25 TRANSLÚCIDO
tinge 56.1 57.1 COR DO ROSTO de pedro
tingeCorte 5.65 5.95 COR DO ROSTO de jesus
maoBarba 9.00 9.40 da própria cabeça
cabeca12 29.00 29.25 CABEÇAS DESENHADAS
rostoTodos 29.00 29.25 todos os cartões
olhar 20.30 20.80 OLHAR
naoSemPalma 18.40 18.70 sem a palma
naoPsiu 22.40 22.70 perto da cabeça
olhoCorte 21.70 21.80 OLHO DESENHADO de jesus
olhoSobrancelha 27.60 27.70 OLHO DESENHADO de pedro
sentado 29.00 29.25 SENTADO
figuraLuz 9.00 9.40 FIGURA DE LUZ
letra 9.00 9.40 TRAÇOS
maoMeio 9.08 9.60 regra 197
gotaAntes 46.00 46.40 antes da concha
luzAntes 17.00 17.30 LUZ DIVINA fora
luzCedo 47.55 47.72 LUZ DIVINA fora
bebeVinho 29.00 29.25 BEBE o vinho
rubor 29.00 29.25 CORADO
caliceAlto 29.00 29.25 CÁLICE de pedro acima
semJato 29.00 29.25 FONTE sem
jatoLonge 29.00 29.25 JATO não termina
jatoSemConcha 29.00 29.25 CONCHA
bebeLonge 29.00 29.25 BEBER: a mão de pedro longe
bebeSeco 29.00 29.25 sem ÁGUA
gotaRosto 29.00 29.25 GOTA d'água no rosto
vendMoeda 29.00 29.25 VENDEDOR com as moedas
moedaSome 29.00 29.25 MOEDAS sumiram
semRecusa 29.00 29.25 RECUSA sem a palma
naoQueixo 29.00 29.25 QUEIXO
cestoCheio 29.00 29.25 CESTO VAZIO fora
cestoSorri 29.00 29.25 CESTO VAZIO com sorriso
ouveVira 40.00 40.40 OUVIR: pedro não olha
ouveReto 40.00 40.40 OUVIR: pedro sem erguer
almaSem 56.20 56.50 ALMA: o brilho
almaFrente 56.20 56.50 BRILHO DA ALMA
comeLonge 29.00 29.25 COME: o pão
semMordida 29.00 29.25 sem a MORDIDA
moedaDupla 29.00 29.25 MOEDAS em dois donos
gotasReta 46.00 46.40 FILA RETA
barbaPerto 29.00 29.25 contorno da própria cabeça
gola 31.80 32.30 GOLA
keysBuraco 44.10 44.40 fora da KEYS_I
gotaDisco 46.00 46.40 DISCO
bocaAntiga 29.00 29.25 contorno da própria cabeça
migalhaBoca 28.90 29.30 MIGALHAS caindo
arestaTorre 0.00 2.50 ARESTA
muroPonta 47.10 47.40 ARESTA
paoQueixo 29.00 29.25 encosta no queixo
semSolas 40.00 40.40 sem o marcador
ajoelhaBaixo 40.00 40.40 35°
ajoelhaSalta 40.00 40.40 AJOELHA de pedro SALTA
sentadoFrente 56.00 56.40 SENTADO
bordaV10 29.00 29.25 (< 5%: nomeado
borda04 29.00 29.25 (< 5%: nomeado
cabeloMao 9.00 9.40 regra 199
maoEncosta 29.00 29.25 encostando
arestaPorta 17.00 17.40 ARESTA
jesusBravo 42.00 42.40 JESUS com cara
arcoCabeca 29.00 29.30 ARCO escuro
luzFraca 48.50 48.80 LUZ DO PAI fraca
luzHaloDentro 48.50 48.80 LUZ DO PAI fraca no halo
luzDois 48.50 48.80 LUZ DO PAI também
pedraCabeca 9.00 9.30 PEDRA rente
serioSorri 29.00 29.30 SÉRIO
cotoveloDentro 17.10 17.40 COTOVELO PARA DENTRO
ameiaRente 53.00 53.30 AMEIAS do muro rentes
medo 17.00 17.25 MEDO
bracoMenor 9.00 9.60 BRAÇO em "<"
bracoMenorLimite 9.00 9.60 BRAÇO em "<"
copaCabeca 52.00 52.40 COPA de arbusto atrás da cabeça de pedro
copaCabecaLimite 52.00 52.40 COPA de arbusto atrás da cabeça de pedro
maoPeito 17.00 17.30 MÃO NO PEITO de pedro
maoPeitoLimite 17.00 17.30 MÃO NO PEITO de pedro
costas 0.50 1.00 DE COSTAS
costasLimite 0.50 1.00 DE COSTAS
contraMao 55.40 55.80 CONTRÁRIO
segueFrente 55.70 56.10 SEGUIR: pedro
ombros 9.00 9.40 DUAS palmas
ombros1 9.00 9.40 palma para cima no QUADRIL
mercFora 43.00 43.30 fora da MOLDURA
molduraMistura 43.00 43.30 MOLDURA com pedro
moedaGrande 44.28 44.36 MOEDA 3D com
moedaParada 44.70 45.00 parada ou subindo
moedaAlegre 43.00 43.30 MOEDAS com ALEGRIA
moedaSem 43.00 43.30 sem as moedas
molduraBorda 43.00 43.30 da borda INTERNA
recuaPouco 24.70 25.00 RECUO: pedro só
recuaCabeca 24.70 25.00 sem baixar a cabeça
maoLonge 14.60 14.90 longe do braço
maoAlta 14.60 14.90 alta demais
bracoEsticado 14.60 14.90 ESTICADO
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 10 → 11 com a câmera do fim do 10, 25 cm ao lado, no começo do 11)
r=$(TESTE=jumpCut78 TA=26.50 TB=29.00 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=2.60 TB=5.75 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de d4'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v130/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
