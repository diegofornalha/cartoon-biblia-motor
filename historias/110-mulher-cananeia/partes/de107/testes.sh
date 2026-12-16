# sh historias/107-isaias55/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/107-isaias55
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 35.0 35.4 isaias cortado
citado 8.8 9.3 citado
antebracoX 17.0 17.4 EM X
quadril 17.0 17.4 QUADRIL
cotoveloVira 17.2 17.7 COTOVELO
piscaChave 35.4 35.6 PISCA
fala 35.0 35.4 FALA com olhos
brilho 49.9 50.6 brilho
brilhoCorte 11.9 12.6 BRILHO salta
cabecaFora 45.0 45.4 cabeça fora
palmaVertical 35.0 35.4 PALMA VERTICAL
fatia 53.0 53.4 FATIA
maosDadas 53.0 53.4 MÃOS de
maoCabeca 53.0 53.4 na cabeça de
bracoT 17.0 17.4 BRAÇO EM T
grupoPouco 50.0 50.4 GRUPO
ceuFaixa 1.0 1.4 céu cinza
palmaBarba 35.0 35.4 PALMA de
altZero 35.0 35.4 _alt = 0
figRosto 50.0 50.4 FIGURANTE d3
jumpCut 30.7 31.2 JUMP CUT
maoCai 30.6 31.1 ERGUIDA cai
poseSalta 30.7 31.1 POSE salta
surge 49.4 50.3 SURGE
citadoEscondido 8.8 9.3 CITADO isaias
bracoEnganchado 53.0 53.4 braços enganchados
peitoBaixo 43.5 44.0 MÃO NO PEITO de isaias baixa
rostoFig 50.0 50.4 ROSTO de d3
translucido 50.0 50.4 TRANSLÚCIDO
tinge 47.4 48.6 COR DO ROSTO de a1
tingeCorte 30.7 31.2 COR DO ROSTO de d5
maoBarba 17.0 17.4 da própria cabeça
cabeca12 50.0 50.4 CABEÇAS DESENHADAS
rostoTodos 50.0 50.4 todos os cartões
objCortado 21.5 21.9 OBJETO-CHAVE
olhar 21.9 22.3 OLHAR
sentado 9.0 9.4 SENTADO
figuraLuz 35.0 35.4 FIGURA DE LUZ
letra 35.0 35.4 TRAÇOS
maoMeio 35.4 36.0 regra 197
gotaAntes 51.7 52.1 antes da concha
darSalta 5.7 6.0 SALTA
receberSemConcha 5.7 6.2 concha
luzAntes 12.5 12.9 LUZ DIVINA fora
bebeVinho 21.5 21.9 BEBE o vinho
rubor 21.5 21.9 CORADO
caliceAlto 21.5 22.0 CÁLICE de vend acima
semJato 12.5 12.9 FONTE sem
jatoLonge 14.8 15.4 JATO não termina
jatoSemConcha 14.8 15.4 CONCHA
bebeLonge 15.7 16.1 BEBER: a mão de d3 longe
bebeSeco 15.7 16.1 sem ÁGUA
gotaRosto 14.8 16.1 GOTA d'água no rosto
vendMoeda 20.0 20.5 VENDEDOR com as moedas
moedaSome 20.0 20.5 MOEDAS sumiram
semRecusa 20.0 20.5 RECUSA sem a palma
naoQueixo 19.0 21.0 QUEIXO
cestoCheio 28.0 28.4 CESTO VAZIO fora
cestoSorri 29.5 29.9 CESTO VAZIO com sorriso
ouveVira 45.0 45.4 OUVIR: a1 não olha
ouveReto 45.0 45.4 OUVIR: a1 sem erguer
almaSem 48.3 48.7 ALMA: o brilho
almaFrente 48.3 48.7 BRILHO DA ALMA
comeLonge 36.85 37.1 COME: o pão
moedaDupla 5.75 6.15 MOEDAS em dois donos
gotasReta 51.3 51.6 FILA RETA
barbaPerto 53.0 53.4 contorno da própria cabeça
gola 43.5 44.0 GOLA
keysBuraco 19.0 19.4 fora da KEYS_I
gotaDisco 51.1 51.4 DISCO
bocaAntiga 36.85 37.1 contorno da própria cabeça
bebeFecha 15.7 16.1 sem a CONCHA aberta
semMordida 37.1 37.4 sem a MORDIDA
migalhaBoca 37.0 37.4 MIGALHAS caindo
arestaTorre 50.0 50.4 cabeça de d3
cestoBorda 31.0 31.4 OBJETO-CHAVE cesto vazio a menos de 5%
paoQueixo 40.0 40.4 encosta no queixo
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=partidaCurta TA=2.5 TB=4.7 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de homem'); echo "partidaCurta => ${r:-NÃO FALHOU}"
