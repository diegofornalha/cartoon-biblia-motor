# sh historias/110-mulher-cananeia/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/110-mulher-cananeia
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 29.0 29.4 jesus cortado
citado 8.0 8.4 citado
antebracoX 29.0 29.4 EM X
quadril 29.0 29.4 QUADRIL
cotoveloVira 29.2 29.7 COTOVELO
piscaChave 29.4 29.6 PISCA
fala 29.0 29.4 FALA com olhos
brilho 62.4 63.1 brilho
brilhoCorte 13.5 14.2 BRILHO salta
cabecaFora 34.5 34.9 cabeça fora
palmaVertical 29.0 29.4 PALMA VERTICAL
fatia 24.0 24.4 FATIA
maosDadas 24.0 24.4 MÃOS de
maoCabeca 24.0 24.4 na cabeça de
bracoT 29.0 29.4 BRAÇO EM T
grupoPouco 21.0 21.4 GRUPO
ceuFaixa 9.0 9.4 céu cinza
palmaBarba 29.0 29.4 PALMA de
altZero 29.0 29.4 _alt = 0
figRosto 24.0 24.4 FIGURANTE d4
jumpCut 36.3 36.8 JUMP CUT
maoCai 36.2 36.6 ERGUIDA cai
poseSalta 36.3 36.7 POSE salta
surge 22.4 23.6 SURGE
citadoEscondido 8.0 8.4 CITADO jesus
bracoEnganchado 24.0 24.4 braços enganchados
peitoBaixo 18.0 18.5 MÃO NO PEITO de jesus baixa
rostoFig 24.0 24.4 ROSTO de d4
translucido 24.0 24.4 TRANSLÚCIDO
tinge 58.8 60.0 COR DO ROSTO de cana
tingeCorte 5.1 5.5 COR DO ROSTO de cana
maoBarba 29.0 29.4 da própria cabeça
cabeca12 24.0 24.4 CABEÇAS DESENHADAS
rostoTodos 24.0 24.4 todos os cartões
objCortado 46.0 46.4 OBJETO-CHAVE
olhar 49.7 50.1 OLHAR
sentado 9.0 9.4 SENTADO
figuraLuz 29.0 29.4 FIGURA DE LUZ
letra 29.0 29.4 TRAÇOS
maoMeio 29.4 30.0 regra 197
gotaAntes 52.0 52.4 antes da concha
darSalta 52.0 52.3 SALTA
receberSemConcha 52.0 52.5 concha
luzAntes 14.5 14.9 LUZ DIVINA fora
bebeVinho 24.0 24.4 BEBE o vinho
rubor 24.0 24.4 CORADO
caliceAlto 24.0 24.4 CÁLICE de d1 acima
semJato 24.0 24.4 FONTE sem
jatoLonge 24.0 24.4 JATO não termina
jatoSemConcha 24.0 24.4 CONCHA
bebeLonge 24.0 24.4 BEBER: a mão de d1 longe
bebeSeco 24.0 24.4 sem ÁGUA
gotaRosto 24.0 24.4 GOTA d'água no rosto
vendMoeda 24.0 24.4 VENDEDOR com as moedas
moedaSome 24.0 24.4 MOEDAS sumiram
semRecusa 24.0 24.4 RECUSA sem a palma
naoQueixo 24.0 24.4 QUEIXO
cestoCheio 24.0 24.4 CESTO VAZIO fora
cestoSorri 24.0 24.4 CESTO VAZIO com sorriso
ouveVira 37.0 37.4 OUVIR: cana não olha
ouveReto 37.0 37.4 OUVIR: cana sem erguer
almaSem 59.0 59.4 ALMA: o brilho
almaFrente 59.0 59.4 BRILHO DA ALMA
comeLonge 24.0 24.4 COME: o pão
semMordida 24.0 24.4 sem a MORDIDA
moedaDupla 24.0 24.4 MOEDAS em dois donos
gotasReta 52.0 52.4 FILA RETA
barbaPerto 24.0 24.4 contorno da própria cabeça
gola 18.0 18.5 GOLA
keysBuraco 15.5 15.9 fora da KEYS_I
gotaDisco 52.0 52.4 DISCO
bocaAntiga 24.0 24.4 contorno da própria cabeça
migalhaBoca 23.2 23.6 MIGALHAS caindo
arestaTorre 9.0 9.4 ARESTA
muroPonta 22.4 22.8 ARESTA
caoBorda 46.0 46.4 a menos de 5%
paoQueixo 24.0 24.4 encosta no queixo
filaReta 55.2 55.8 FILA RETA
semSolas 34.5 34.9 sem o marcador
ajoelhaBaixo 34.5 34.9 35°
ajoelhaSalta 33.0 33.5 AJOELHA de cana SALTA
sentadoFrente 59.0 59.4 SENTADO
bordaV10 24.0 24.4 (< 5%: nomeado
cabeloMao 14.0 14.4 regra 199
maoEncosta 24.0 24.4 encostando
arestaPorta 1.0 1.4 ARESTA
semMoldura 46.0 46.4 MOLDURA
caoFrente 46.0 46.4 CACHORRINHO de frente
clamorSorri 15.0 15.4 SORRISO
clamorErgue 15.0 15.4 ERGUIDO acima
silencioFala 18.0 18.4 SILÊNCIO: jesus falando
empurra 24.0 24.4 MANDA EMBORA
jesusBravo 40.0 40.4 JESUS com cara
feSemSorriso 52.0 52.4 FÉ: jesus sem sorriso
curaSemSorriso 57.6 58.0 a filha sem sorriso
curaSemBrilho 57.6 58.0 sem o brilho
filhaAssusta 3.0 3.4 ASSUSTADORA
luzForaCura 59.0 59.4 LUZ DIVINA fora
migalhaNasce 43.2 43.6 não cai da MESA
migalhaRosto 43.2 43.6 MIGALHA no rosto
migalhaSobe 45.4 46.0 MIGALHA SOBE
migalhaCao 45.6 46.0 boca do CACHORRINHO
migalhaComer 46.0 46.4 MIGALHAS caindo
arcoCabeca 23.0 23.4 ARCO escuro
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 08 → 09 com a câmera reprovada do 09)
r=$(TESTE=jumpCut78 TA=20.18 TB=26.12 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=12.02 TB=13.72 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de cana'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
