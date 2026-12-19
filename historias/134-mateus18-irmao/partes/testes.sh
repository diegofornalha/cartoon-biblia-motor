# sh historias/134-mateus18-irmao/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   planos usados: 19 (Jesus de perto, 45,50–45,90), 01 (os quatro na estrada, 1,00–1,25), 18 (Pedro de perto, 43,20–43,50), 02 (Jesus de perto com a palma),
#   o exemplo na moldura (03, 04, 06, 08, 12, 13) e os planos próprios de cada regra nova [134] (no fim)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/134-mateus18-irmao
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 45.50 45.90 jesus cortado
citado 0.10 0.50 citado
antebracoX 45.50 45.90 EM X
quadril 45.50 45.90 QUADRIL
cotoveloVira 7.00 7.30 COTOVELO
piscaChave 45.50 45.70 PISCA
fala 45.50 45.90 FALA com olhos
brilho 56.1 56.9 brilho
brilhoCorte 14.70 15.40 BRILHO salta
cabecaFora 51.50 51.80 cabeça fora
palmaVertical 45.50 45.90 PALMA VERTICAL
fatia 1.00 1.25 FATIA
maosDadas 1.00 1.25 MÃOS de
maoCabeca 1.00 1.25 na cabeça de
bracoT 45.50 45.90 BRAÇO EM T
grupoPouco 1.00 1.25 GRUPO
ceuFaixa 45.50 45.90 céu cinza
palmaBarba 45.50 45.90 PALMA de
altZero 45.50 45.90 _alt = 0
figRosto 1.00 1.25 FIGURANTE d3
jumpCut 52.80 53.20 JUMP CUT
maoCai 49.70 50.30 ERGUIDA cai
poseSalta 49.90 50.40 POSE salta
surge 49.90 50.50 SURGE
citadoEscondido 0.10 0.50 CITADO jesus
bracoEnganchado 1.00 1.25 braços enganchados
peitoBaixo 5.15 5.60 MÃO NO PEITO de jesus baixa
rostoFig 1.00 1.25 ROSTO de d3
translucido 1.00 1.25 TRANSLÚCIDO
tinge 56.1 57.1 COR DO ROSTO de pedro
tingeCorte 2.45 2.75 COR DO ROSTO de jesus
maoBarba 45.50 45.90 da própria cabeça
cabeca12 1.00 1.25 CABEÇAS DESENHADAS
rostoTodos 1.00 1.25 todos os cartões
olhar 10.30 10.80 OLHAR
naoSemPalma 43.35 43.65 sem a palma
naoPsiu 45.65 45.95 perto da cabeça
olhoCorte 36.95 37.05 OLHO DESENHADO de jesus
olhoSobrancelha 42.67 42.77 OLHO DESENHADO de pedro
sentado 1.00 1.25 SENTADO
figuraLuz 45.50 45.90 FIGURA DE LUZ
letra 45.50 45.90 TRAÇOS
maoMeio 45.58 46.10 regra 197
gotaAntes 45.65 46.05 antes da concha
luzAntes 43.20 43.50 LUZ DIVINA fora
luzCedo 39.10 39.27 LUZ DIVINA fora
luzCedo20 48.85 49.02 LUZ DIVINA fora
bebeVinho 1.00 1.25 BEBE o vinho
rubor 1.00 1.25 CORADO
caliceAlto 1.00 1.25 CÁLICE de pedro acima
semJato 1.00 1.25 FONTE sem
jatoLonge 1.00 1.25 JATO não termina
jatoSemConcha 1.00 1.25 CONCHA
bebeLonge 1.00 1.25 BEBER: a mão de pedro longe
bebeSeco 1.00 1.25 sem ÁGUA
gotaRosto 1.00 1.25 GOTA d'água no rosto
vendMoeda 1.00 1.25 VENDEDOR com as moedas
moedaSome 1.00 1.25 MOEDAS sumiram
semRecusa 1.00 1.25 RECUSA sem a palma
naoQueixo 1.00 1.25 QUEIXO
cestoCheio 1.00 1.25 CESTO VAZIO fora
cestoSorri 1.00 1.25 CESTO VAZIO com sorriso
ouveVira 35.50 35.90 OUVIR: pedro não olha
ouveReto 35.50 35.90 OUVIR: pedro sem erguer
almaSem 56.20 56.50 ALMA: o brilho
almaFrente 56.20 56.50 BRILHO DA ALMA
comeLonge 1.00 1.25 COME: o pão
semMordida 1.00 1.25 sem a MORDIDA
moedaDupla 1.00 1.25 MOEDAS em dois donos
gotasReta 45.65 46.05 FILA RETA
barbaPerto 1.00 1.25 contorno da própria cabeça
gola 5.15 5.60 GOLA
keysBuraco 39.00 39.30 fora da KEYS_I
gotaDisco 45.65 46.05 DISCO
bocaAntiga 1.00 1.25 contorno da própria cabeça
migalhaBoca 0.90 1.30 MIGALHAS caindo
arestaTorre 31.00 33.10 ARESTA
muroPonta 47.50 47.80 ARESTA
paoQueixo 1.00 1.25 encosta no queixo
semSolas 35.50 35.90 sem o marcador
ajoelhaBaixo 35.50 35.90 35°
ajoelhaSalta 35.50 35.90 AJOELHA de pedro SALTA
sentadoFrente 56.00 56.40 SENTADO
bordaV10 1.00 1.25 (< 5%: nomeado
borda04 1.00 1.25 (< 5%: nomeado
cabeloMao 45.50 45.90 regra 199
maoEncosta 1.00 1.25 encostando
arestaPorta 43.20 43.60 ARESTA
jesusBravo 38.00 38.40 JESUS com cara
arcoCabeca 1.00 1.30 ARCO escuro
luzFraca 39.95 40.35 LUZ DO PAI fraca
luzHaloDentro 39.95 40.35 LUZ DO PAI fraca no halo
luzDois 40.50 40.80 LUZ DO PAI também
pedraCabeca 33.50 33.80 PEDRA rente
serioSorri 26.50 26.80 SÉRIO
cotoveloDentro 43.10 43.40 COTOVELO PARA DENTRO
ameiaRente 47.50 47.80 AMEIAS do muro rentes
medo 43.20 43.45 MEDO
bracoMenor 45.50 46.10 BRAÇO em "<"
bracoMenorLimite 45.50 46.10 BRAÇO em "<"
copaCabeca 48.00 48.40 COPA de arbusto atrás da cabeça de pedro
copaCabecaLimite 48.00 48.40 COPA de arbusto atrás da cabeça de pedro
maoPeito 43.20 43.50 MÃO NO PEITO de pedro
maoPeitoLimite 43.20 43.50 MÃO NO PEITO de pedro
costas 9.70 10.20 DE COSTAS
costasLimite 9.60 10.80 DE COSTAS
contraMao 10.05 10.40 CONTRÁRIO
segueFrente 1.00 1.25 SEGUIR: pedro
ombros 45.50 45.90 DUAS palmas
ombros1 45.50 45.90 palma para cima no QUADRIL
exemploFora 8.00 8.30 fora da MOLDURA
molduraMistura 8.00 8.30 MOLDURA com pedro
molduraBorda 8.00 8.30 da borda INTERNA
maoSalta 45.55 45.75 SALTA
maoSaltaLimite 45.55 45.75 SALTA 5.
bracosW 45.50 45.80 BRAÇOS EM W
bracosWLimite 45.50 45.80 BRAÇOS EM W
punhosW 45.50 45.80 PUNHOS ALTOS
punhosWLimite 45.50 45.80 PUNHOS ALTOS
raiva 29.00 29.30 cara de raiva
trama 29.00 29.30 cara de trama
ombroReto 15.70 16.00 braço RETO
ombroTras 15.70 16.00 por TRÁS
ombroLonge 15.70 16.00 MÃO NO OMBRO longe
testemunhaCerco 21.50 21.80 do outro lado
testemunhaPerto 21.50 21.80 a 1.38 m
testemunhaMao 21.50 21.80 ERGUIDA (v 452
testemunhaDedo 21.50 21.80 aponta o dedo
afastaPerto 31.60 31.90 a 0.98 m
afastaJunto 31.60 31.90 anda junto
afastaAlegre 31.60 31.90 sem a cara TRISTE
afastaRiso 31.60 31.90 sorri enquanto
apontaDobrado 38.30 38.60 braço dobrado
apontaAlto 38.30 38.60 mão alta
apontaColado 38.30 38.60 colada
apontaSemDedo 38.30 38.60 PARA BAIXO sem o dedo
apontaCimaBaixo 39.55 39.80 mão baixa
apontaCabeca 39.55 39.80 perto da cabeça
apontaOutro 38.30 38.60 não está solto
luzDoisFraca 49.60 49.90 LUZ DOS DOIS fraca
luzDoisDentro 49.60 49.90 LUZ DOS DOIS fraca
luzDoisLimite 49.60 49.90 +39
meioFora 53.20 53.50 não está entre
meioFileira 53.20 53.50 FILEIRA
meioPequeno 53.30 53.50 pequeno (
olhoRevira 49.00 49.30 OLHO REVIRADO
bordaLuz 39.80 40.00 BORDA DURA
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 21 → 22 com a câmera do fim do 21, 25 cm ao lado, no começo do 22)
r=$(TESTE=jumpCut78 TA=39.70 TB=40.10 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'mesmo ângulo' | cut -c1-200); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=inclina78 TA=39.70 TB=40.10 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'POR INCLINAÇÃO' | cut -c1-200); echo "inclina78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta134 TA=30.97 TB=33.12 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de a3'); echo "partidaCurta134 => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v135/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
