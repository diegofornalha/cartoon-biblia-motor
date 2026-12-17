# sh historias/124-mateus16-chaves/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/124-mateus16-chaves
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 7.20 7.55 jesus cortado
citado 0.10 0.50 citado
antebracoX 7.20 7.55 EM X
quadril 7.20 7.55 QUADRIL
cotoveloVira 7.38 7.82 COTOVELO
piscaChave 7.30 7.48 PISCA
fala 7.20 7.55 FALA com olhos
brilho 56.1 56.9 brilho
brilhoCorte 11.61 12.24 BRILHO salta
cabecaFora 30.00 30.40 cabeça fora
palmaVertical 7.20 7.55 PALMA VERTICAL
fatia 19.00 19.25 FATIA
maosDadas 19.00 19.25 MÃOS de
maoCabeca 19.00 19.25 na cabeça de
bracoT 7.20 7.55 BRAÇO EM T
grupoPouco 18.90 19.40 GRUPO
ceuFaixa 9.00 9.40 céu cinza
palmaBarba 7.20 7.55 PALMA de
altZero 7.20 7.55 _alt = 0
figRosto 19.00 19.25 FIGURANTE d4
jumpCut 29.30 29.90 JUMP CUT
maoCai 32.60 33.20 ERGUIDA cai
poseSalta 32.70 33.20 POSE salta
surge 8.30 8.90 SURGE
citadoEscondido 0.10 0.50 CITADO jesus
bracoEnganchado 19.00 19.25 braços enganchados
peitoBaixo 15.90 16.40 MÃO NO PEITO de jesus baixa
rostoFig 19.00 19.25 ROSTO de d4
translucido 19.00 19.25 TRANSLÚCIDO
tinge 56.1 57.1 COR DO ROSTO de pedro
tingeCorte 5.36 5.66 COR DO ROSTO de jesus
maoBarba 7.20 7.55 da própria cabeça
cabeca12 19.00 19.25 CABEÇAS DESENHADAS
rostoTodos 19.00 19.25 todos os cartões
objCortado 34.55 34.91 OBJETO-CHAVE
pedraBorda 35.00 35.30 a menos de 5%
olhar 17.10 17.40 OLHAR
sentado 9.00 9.40 SENTADO
figuraLuz 7.20 7.55 FIGURA DE LUZ
letra 7.20 7.55 TRAÇOS
maoMeio 7.38 7.90 regra 197
gotaAntes 50.00 50.40 antes da concha
darSalta 42.10 42.45 SALTA
receberSemConcha 42.20 42.60 concha
luzAntes 21.00 21.40 LUZ DIVINA fora
luzCedo 30.78 30.92 LUZ DIVINA fora
bebeVinho 9.00 9.25 BEBE o vinho
rubor 9.00 9.25 CORADO
caliceAlto 9.00 9.25 CÁLICE de pedro acima
semJato 9.00 9.25 FONTE sem
jatoLonge 9.00 9.25 JATO não termina
jatoSemConcha 9.00 9.25 CONCHA
bebeLonge 9.00 9.25 BEBER: a mão de pedro longe
bebeSeco 9.00 9.25 sem ÁGUA
gotaRosto 9.00 9.25 GOTA d'água no rosto
vendMoeda 9.00 9.25 VENDEDOR com as moedas
moedaSome 9.00 9.25 MOEDAS sumiram
semRecusa 9.00 9.25 RECUSA sem a palma
naoQueixo 9.00 9.25 QUEIXO
cestoCheio 9.00 9.25 CESTO VAZIO fora
cestoSorri 9.00 9.25 CESTO VAZIO com sorriso
ouveVira 28.00 28.40 OUVIR: pedro não olha
ouveReto 28.00 28.40 OUVIR: pedro sem erguer
almaSem 56.20 56.50 ALMA: o brilho
almaFrente 56.20 56.50 BRILHO DA ALMA
comeLonge 9.00 9.25 COME: o pão
semMordida 9.00 9.25 sem a MORDIDA
moedaDupla 9.00 9.25 MOEDAS em dois donos
gotasReta 50.00 50.40 FILA RETA
barbaPerto 9.00 9.25 contorno da própria cabeça
gola 15.90 16.40 GOLA
keysBuraco 43.90 44.20 fora da KEYS_I
gotaDisco 50.00 50.40 DISCO
bocaAntiga 9.00 9.25 contorno da própria cabeça
migalhaBoca 8.90 9.30 MIGALHAS caindo
arestaTorre 4.40 5.50 ARESTA
muroPonta 0.00 1.00 ARESTA
paoQueixo 9.00 9.25 encosta no queixo
semSolas 30.00 30.40 sem o marcador
ajoelhaBaixo 30.00 30.40 35°
ajoelhaSalta 30.00 30.40 AJOELHA de pedro SALTA
sentadoFrente 53.00 53.40 SENTADO
bordaV10 9.00 9.25 (< 5%: nomeado
borda04 9.00 9.25 (< 5%: nomeado
cabeloMao 7.20 7.55 regra 199
maoEncosta 19.00 19.25 encostando
arestaPorta 20.60 21.00 ARESTA
jesusBravo 37.00 37.40 JESUS com cara
arcoCabeca 19.00 19.40 ARCO escuro
luzFraca 31.70 31.95 LUZ DO PAI fraca
luzHaloDentro 31.70 31.95 LUZ DO PAI fraca no halo
luzDois 31.70 31.95 LUZ DO PAI também
chaveSolta 37.00 37.30 CHAVE solta
chaveSemSegura 44.60 44.90 sem a pose de segurar
chaveSome 47.50 47.80 CHAVE sumiu
chaveCabeca 56.20 56.50 CHAVE a
chaveDeLado 47.40 47.70 de lado
chavePequena 42.50 42.80 CHAVE com
giroSalta 43.95 44.50 GIRO da chave SALTA
giroIncompleto 44.50 44.80 não chegou
pedraCabeca 34.55 34.91 PEDRA rente
pedraCortada 34.55 34.91 PEDRA cortada
pedraPequena 34.55 34.91 PEDRA com
pedraSemMao 34.55 34.91 não aponta
naoSemPalma 51.40 51.80 sem a palma
naoPsiu 51.40 51.80 perto da cabeça
serioSorri 25.50 25.90 SÉRIO
cotoveloDentro 53.00 53.30 COTOVELO PARA DENTRO
ameiaRente 56.20 56.50 AMEIAS do muro rentes
peitoBaixo22 56.20 56.50 MÃO NO PEITO de pedro baixa
medo 9.00 9.25 MEDO
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 08 → 09 com a câmera do fim do 08 no 09)
r=$(TESTE=jumpCut78 TA=18.22 TB=22.28 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=8.42 TB=10.25 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de d4'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v125/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
