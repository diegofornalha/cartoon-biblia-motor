# sh historias/130-dez-leprosos/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/130-dez-leprosos
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 16.30 16.60 jesus cortado
citado 0.10 0.50 citado
antebracoX 46.00 46.35 EM X
quadril 46.00 46.35 QUADRIL
cotoveloVira 46.00 46.45 COTOVELO
piscaChave 46.15 46.35 PISCA
fala 46.00 46.35 FALA com olhos
brilho 52.10 52.90 brilho
brilhoCorte 12.00 12.60 BRILHO salta
cabecaFora 32.20 32.50 cabeça fora
palmaVertical 46.00 46.35 PALMA VERTICAL
fatia 47.60 47.85 FATIA
maosDadas 47.60 47.85 MÃOS de
maoCabeca 47.60 47.85 na cabeça de
bracoT 46.00 46.35 BRAÇO EM T
grupoPouco 47.60 48.00 GRUPO
ceuFaixa 10.50 10.90 céu cinza
palmaBarba 46.00 46.35 PALMA de
altZero 46.00 46.35 _alt = 0
figRosto 47.60 47.85 FIGURANTE d4
jumpCut 31.80 32.30 JUMP CUT
maoCai 36.90 37.40 ERGUIDA cai
poseSalta 36.90 37.40 POSE salta
surge 8.30 8.90 SURGE
citadoEscondido 0.10 0.50 CITADO jesus
bracoEnganchado 47.60 47.85 braços enganchados
peitoBaixo 46.20 46.60 MÃO NO PEITO de jesus baixa
rostoFig 47.60 47.85 ROSTO de d4
translucido 47.60 47.85 TRANSLÚCIDO
tinge 52.10 53.10 COR DO ROSTO de sam
tingeCorte 6.00 6.35 COR DO ROSTO de jesus
maoBarba 46.00 46.35 da própria cabeça
cabeca12 47.60 47.85 CABEÇAS DESENHADAS
rostoTodos 47.60 47.85 todos os cartões
objCortado 21.90 22.20 OBJETO-CHAVE
olhar 16.10 16.70 OLHAR
sentado 47.60 47.85 SENTADO
figuraLuz 46.00 46.35 FIGURA DE LUZ
letra 46.00 46.35 TRAÇOS
maoMeio 46.00 46.45 regra 197
gotaAntes 46.00 46.40 antes da concha
luzAntes 18.00 18.40 LUZ DIVINA fora
luzCedo 26.14 26.25 LUZ DIVINA fora
bebeVinho 47.60 47.85 BEBE o vinho
rubor 47.60 47.85 CORADO
caliceAlto 47.60 47.85 CÁLICE de sam acima
semJato 47.60 47.85 FONTE sem
jatoLonge 47.60 47.85 JATO não termina
jatoSemConcha 47.60 47.85 CONCHA
bebeLonge 47.60 47.85 BEBER: a mão de sam longe
bebeSeco 47.60 47.85 sem ÁGUA
gotaRosto 47.60 47.85 GOTA d'água no rosto
vendMoeda 47.60 47.85 VENDEDOR com as moedas
moedaSome 47.60 47.85 MOEDAS sumiram
semRecusa 47.60 47.85 RECUSA sem a palma
naoQueixo 47.60 47.85 QUEIXO
cestoCheio 47.60 47.85 CESTO VAZIO fora
cestoSorri 47.60 47.85 CESTO VAZIO com sorriso
ouveVira 47.60 47.85 OUVIR: sam não olha
ouveReto 47.60 47.85 OUVIR: sam sem erguer
almaSem 52.10 52.40 ALMA: o brilho
almaFrente 52.10 52.40 BRILHO DA ALMA
comeLonge 47.60 47.85 COME: o pão
semMordida 47.60 47.85 sem a MORDIDA
moedaDupla 47.60 47.85 MOEDAS em dois donos
gotasReta 46.00 46.40 FILA RETA
barbaPerto 47.60 47.85 contorno da própria cabeça
gola 46.20 46.60 GOLA
keysBuraco 24.40 24.70 fora da KEYS_I
gotaDisco 46.00 46.40 DISCO
bocaAntiga 47.60 47.85 contorno da própria cabeça
migalhaBoca 47.60 48.00 MIGALHAS caindo
arestaTorre 6.20 7.70 ARESTA
muroPonta 6.20 7.70 ARESTA
paoQueixo 47.60 47.85 encosta no queixo
semSolas 32.20 32.50 sem o marcador
ajoelhaBaixo 32.20 32.50 35°
ajoelhaSalta 29.70 30.00 AJOELHA de sam SALTA
sentadoFrente 52.10 52.40 SENTADO
bordaV10 47.60 47.85 (< 5%: nomeado
borda25 47.60 47.85 (< 5%: nomeado
cabeloMao 46.00 46.35 regra 199
maoEncosta 47.60 47.85 encostando
jesusBravo 35.50 35.80 JESUS com cara
arcoCabeca 16.20 16.60 ARCO escuro
cotoveloDentro 52.00 52.40 COTOVELO PARA DENTRO
ameiaRente 52.10 52.40 AMEIAS do muro rentes
dezFalta 8.67 8.85 CONTA DOS DEZ: só 9
dezCabecas 8.67 8.85 se encostam
rostoDisco 30.00 30.50 COR DO ROSTO de sam
jesusPerto 13.60 13.90 JESUS PERTO de sam
panoAntes 21.50 21.90 FIGURINO: lp2 sem o pano
panoDepois 25.10 25.40 ainda com o pano
semTurbante 25.10 25.40 sem o turbante
mancha 10.50 10.80 MANCHA
curadoTriste 25.20 25.50 CURADO sem alegria
curadoCabisbaixo 25.20 25.50 CURADO de cabeça baixa
panoFlutua 25.40 25.70 FLUTUANDO
panoLonge 21.95 22.15 caindo LONGE
panoBorda 21.95 22.15 PANO de
luzFraca 24.80 25.10 LUZ em
luzForaJanela 26.30 26.60 LUZ DIVINA fora
clamorSorri 10.50 10.80 CLAMOR com sorriso
louvorSuplica 28.10 28.40 LOUVOR = SÚPLICA
louvorPerto 28.10 28.40 LOUVOR = SÚPLICA
louvorSemErgue 28.10 28.40 sem o rosto erguido
n1Parado 21.60 21.90 CONTRÁRIO
cameraRapida 23.30 23.60 CONTRÁRIO
levantaPouco 44.69 45.80 LEVANTAR pequeno
copaCabeca 10.50 10.80 COPA de oliveira
c2Dentro 52.00 52.50 BRAÇO em "<"
escondido 37.30 37.60 ESCONDIDO PELO MOTOR
turbanteTopo 32.70 33.00 DESENHO de sam
garcom 41.10 41.50 BRAÇO DE GARÇOM
olharTela 43.20 43.50 OLHAR NA TELA
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 08 → 09 com a câmera do fim do 08 no começo do 09)
r=$(TESTE=jumpCut78 TA=16.80 TB=19.00 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=olhoCorte TA=16.80 TB=18.00 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'OLHO DESENHADO' | cut -c1-150); echo "olhoCorte => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=19.53 TB=21.45 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de lp9'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v131/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
