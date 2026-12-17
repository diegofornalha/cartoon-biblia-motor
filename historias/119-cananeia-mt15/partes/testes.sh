# sh historias/119-cananeia-mt15/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/119-cananeia-mt15
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 25.56 25.91 jesus cortado
citado 7.45 7.80 citado
antebracoX 25.56 25.91 EM X
quadril 25.56 25.91 QUADRIL
cotoveloVira 25.74 26.18 COTOVELO
piscaChave 25.91 26.09 PISCA
fala 25.56 25.91 FALA com olhos
brilho 54.1 54.9 brilho
brilhoCorte 9.61 10.24 BRILHO salta
cabecaFora 30.93 31.33 cabeça fora
palmaVertical 25.56 25.91 PALMA VERTICAL
fatia 20.79 21.04 FATIA
maosDadas 20.79 21.04 MÃOS de
maoCabeca 20.79 21.04 na cabeça de
bracoT 25.56 25.91 BRAÇO EM T
grupoPouco 17.92 18.45 GRUPO
ceuFaixa 7.40 7.80 céu cinza
palmaBarba 25.56 25.91 PALMA de
altZero 25.56 25.91 _alt = 0
figRosto 20.79 21.04 FIGURANTE d4
jumpCut 29.8 30.4 JUMP CUT
maoCai 29.7 30.3 ERGUIDA cai
poseSalta 29.8 30.3 POSE salta
surge 19.77 20.53 SURGE
citadoEscondido 7.45 7.80 CITADO jesus
bracoEnganchado 20.79 21.04 braços enganchados
peitoBaixo 13.99 14.64 MÃO NO PEITO de jesus baixa
rostoFig 20.79 21.04 ROSTO de d4
translucido 20.79 21.04 TRANSLÚCIDO
tinge 51.0 52.1 COR DO ROSTO de cana
tingeCorte 5.36 5.66 COR DO ROSTO de cana
maoBarba 25.56 25.91 da própria cabeça
cabeca12 20.79 21.04 CABEÇAS DESENHADAS
rostoTodos 20.79 21.04 todos os cartões
objCortado 40.92 41.26 OBJETO-CHAVE
olhar 44.07 44.41 OLHAR
sentado 7.40 7.80 SENTADO
figuraLuz 25.56 25.91 FIGURA DE LUZ
letra 25.56 25.91 TRAÇOS
maoMeio 25.91 26.45 regra 197
gotaAntes 46.09 46.46 antes da concha
darSalta 46.09 46.37 SALTA
receberSemConcha 46.09 46.55 concha
luzAntes 10.51 10.87 LUZ DIVINA fora
bebeVinho 20.79 21.04 BEBE o vinho
rubor 20.79 21.04 CORADO
caliceAlto 20.79 21.04 CÁLICE de d1 acima
semJato 20.79 21.04 FONTE sem
jatoLonge 20.79 21.04 JATO não termina
jatoSemConcha 20.79 21.04 CONCHA
bebeLonge 20.79 21.04 BEBER: a mão de d1 longe
bebeSeco 20.79 21.04 sem ÁGUA
gotaRosto 20.79 21.04 GOTA d'água no rosto
vendMoeda 20.79 21.04 VENDEDOR com as moedas
moedaSome 20.79 21.04 MOEDAS sumiram
semRecusa 20.79 21.04 RECUSA sem a palma
naoQueixo 20.79 21.04 QUEIXO
cestoCheio 20.79 21.04 CESTO VAZIO fora
cestoSorri 20.79 21.04 CESTO VAZIO com sorriso
ouveVira 44.2 44.6 OUVIR: cana não olha
ouveReto 44.2 44.6 OUVIR: cana sem erguer
almaSem 51.17 51.46 ALMA: o brilho
almaFrente 51.17 51.46 BRILHO DA ALMA
comeLonge 20.79 21.04 COME: o pão
semMordida 20.79 21.04 sem a MORDIDA
moedaDupla 20.79 21.04 MOEDAS em dois donos
gotasReta 46.09 46.46 FILA RETA
barbaPerto 20.79 21.04 contorno da própria cabeça
gola 13.99 14.64 GOLA
keysBuraco 11.55 11.95 fora da KEYS_I
gotaDisco 46.09 46.46 DISCO
bocaAntiga 20.79 21.04 contorno da própria cabeça
migalhaBoca 20.28 20.53 MIGALHAS caindo
arestaTorre 7.40 7.80 ARESTA
muroPonta 19.77 20.17 ARESTA
caoBorda 40.92 41.26 a menos de 5%
paoQueixo 20.79 21.04 encosta no queixo
filaReta 48.73 49.10 FILA RETA
semSolas 30.93 31.33 sem o marcador
ajoelhaBaixo 30.93 31.33 35°
ajoelhaSalta 29.50 29.95 AJOELHA de cana SALTA
sentadoFrente 51.17 51.46 SENTADO
bordaV10 20.79 21.04 (< 5%: nomeado
cabeloMao 10.05 10.42 regra 199
maoEncosta 20.79 21.04 encostando
arestaPorta 1.14 1.60 ARESTA
semMoldura 40.92 41.26 MOLDURA
caoFrente 40.92 41.26 CACHORRINHO de frente
clamorSorri 10.96 11.33 SORRISO
clamorErgue 10.96 11.33 ERGUIDO acima
silencioFala 13.99 14.51 SILÊNCIO: jesus falando
empurra 20.79 21.04 MANDA EMBORA
jesusBravo 33.93 34.35 JESUS com cara
feSemSorriso 46.09 46.46 FÉ: jesus sem sorriso
curaSemSorriso 50.22 50.46 a filha sem sorriso
curaSemBrilho 50.22 50.46 sem o brilho
filhaAssusta 3.32 3.71 ASSUSTADORA
luzForaCura 51.17 51.46 LUZ DIVINA fora
migalhaNasce 37.52 38.08 não cai da MESA
migalhaRosto 37.52 38.08 MIGALHA no rosto
migalhaSobe 40.40 40.92 MIGALHA SOBE
migalhaCao 40.57 40.92 boca do CACHORRINHO
migalhaComer 40.92 41.26 MIGALHAS caindo
arcoCabeca 20.15 20.41 ARCO escuro
borda04 7.13 7.25 (< 5%: nomeado
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 08 → 09 com a câmera reprovada do 09) [119: TA/TB nos cortes novos]
r=$(TESTE=jumpCut78 TA=16.83 TB=22.14 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=8.32 TB=9.80 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de cana'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v120/dips.XXXX); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
