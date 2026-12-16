# sh historias/111-jesus-anda-aguas/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/111-jesus-anda-aguas
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 30.0 30.4 jesus cortado
citado 8.1 8.4 citado
antebracoX 30.0 30.4 EM X
quadril 30.0 30.4 QUADRIL
cotoveloVira 29.9 30.4 COTOVELO
piscaChave 30.2 30.4 PISCA
fala 30.0 30.4 FALA com olhos
brilho 62.4 63.1 brilho
brilhoCorte 14.8 15.5 BRILHO salta
cabecaFora 36.0 36.4 cabeça fora
palmaVertical 30.0 30.4 PALMA VERTICAL
fatia 25.8 26.2 FATIA
maosDadas 25.8 26.2 MÃOS de
maoCabeca 59.5 59.9 na cabeça de
bracoT 30.0 30.4 BRAÇO EM T
grupoPouco 10.0 10.4 GRUPO
ceuFaixa 9.5 9.9 céu cinza
palmaBarba 30.0 30.4 PALMA de
altZero 30.0 30.4 _alt = 0
figRosto 59.5 59.9 FIGURANTE d4
jumpCut 28.9 29.4 JUMP CUT
maoCai 46.6 47.0 ERGUIDA cai
poseSalta 46.8 47.2 POSE salta
surge 24.7 25.8 SURGE
citadoEscondido 8.1 8.4 CITADO jesus
bracoEnganchado 25.8 26.2 braços enganchados
peitoBaixo 30.0 30.5 MÃO NO PEITO de jesus baixa
rostoFig 25.8 26.2 ROSTO de d4
translucido 25.8 26.2 TRANSLÚCIDO
tinge 64.8 66.0 COR DO ROSTO de jesus
tingeCorte 14.8 15.3 COR DO ROSTO de pedro
maoBarba 30.0 30.4 da própria cabeça
cabeca12 25.8 26.2 CABEÇAS DESENHADAS
rostoTodos 25.8 26.2 todos os cartões
objCortado 1.0 1.4 OBJETO-CHAVE
objBorda 1.0 1.4 a menos de 5%
olhar 20.0 20.2 OLHAR
sentado 8.3 8.7 SENTADO
figuraLuz 30.0 30.4 FIGURA DE LUZ
letra 30.0 30.4 TRAÇOS
maoMeio 30.0 30.6 regra 197
gotaAntes 30.0 30.4 antes da concha
darSalta 30.0 30.3 SALTA
receberSemConcha 30.0 30.5 concha
luzAntes 16.0 16.4 LUZ DIVINA fora
bebeVinho 25.8 26.2 BEBE o vinho
rubor 25.8 26.2 CORADO
caliceAlto 25.8 26.2 CÁLICE de pedro acima
semJato 25.8 26.2 FONTE sem
jatoLonge 25.8 26.2 JATO não termina
jatoSemConcha 25.8 26.2 CONCHA
bebeLonge 25.8 26.2 BEBER: a mão de pedro longe
bebeSeco 25.8 26.2 sem ÁGUA
gotaRosto 25.8 26.2 GOTA d'água no rosto
vendMoeda 25.8 26.2 VENDEDOR com as moedas
moedaSome 25.8 26.2 MOEDAS sumiram
semRecusa 25.8 26.2 RECUSA sem a palma
naoQueixo 25.8 26.2 QUEIXO
cestoCheio 25.8 26.2 CESTO VAZIO fora
cestoSorri 25.8 26.2 CESTO VAZIO com sorriso
ouveVira 52.0 52.4 OUVIR: pedro não olha
ouveReto 52.0 52.4 OUVIR: pedro sem erguer
almaSem 65.0 65.4 ALMA: o brilho
almaFrente 65.0 65.4 BRILHO DA ALMA
comeLonge 25.8 26.2 COME: o pão
semMordida 25.8 26.2 sem a MORDIDA
moedaDupla 25.8 26.2 MOEDAS em dois donos
gotasReta 30.0 30.4 FILA RETA
barbaPerto 25.8 26.2 contorno da própria cabeça
gola 30.0 30.5 GOLA
keysBuraco 29.2 29.6 fora da KEYS_I
gotaDisco 30.0 30.4 DISCO
bocaAntiga 25.8 26.2 contorno da própria cabeça
migalhaBoca 26.0 26.4 MIGALHAS caindo
arestaTorre 1.0 1.4 ARESTA
paoQueixo 25.8 26.2 encosta no queixo
semSolas 62.5 62.9 sem o marcador
ajoelhaBaixo 62.5 62.9 35°
ajoelhaSalta 61.8 62.1 AJOELHA de pedro SALTA
sentadoFrente 59.5 59.9 SENTADO
bordaV10 25.8 26.2 (< 5%: nomeado
cabeloMao 30.0 30.4 regra 199
maoEncosta 25.8 26.2 encostando
grupoGeralVerbo 10.0 10.4 isento como 'geral'
grupoSemAlt 10.0 10.4 sem _alt
grupoBaixo 10.0 10.4 da altura (regras 7/51)
contornoBarco 21.0 21.4 CONTORNO de o barco
contornoPedra 1.0 1.4 CONTORNO de pedra
pesFora 21.0 21.4 os PÉS de jesus
foraSuperficie 21.0 21.4 fora da superfície
noLago 32.0 32.4 NO LAGO
olhosAgua 46.6 46.9 os olhos de pedro na água
afundaSalta 46.3 46.6 AFUNDA de pedro SALTA
maosDadasPunho 50.0 50.4 MÃOS DADAS NO PUNHO
puxaAtras 50.0 50.4 PUNHO: jesus atrás
fantasmaVisto 23.0 23.4 FANTASMA
medoSorri 23.0 23.4 MEDO de d4 com SORRISO
medoErgue 25.8 26.2 MEDO de pedro com o braço ERGUIDO
ventoDepois 59.5 59.9 VENTO PARA
ondaParada 58.0 58.4 TRANSFORMADO a onda grande se moveu
jesusBravo 52.0 52.4 JESUS com cara
luaDisco 59.5 59.9 LUA em DISCO
geralReage 12.8 13.3 GERAL REAGE
altVisivel 49.45 49.8 ALTURA VISÍVEL de pedro
levantaPouco 49.8 50.7 LEVANTA: pedro
punhoContorno 49.7 50.2 ENCOSTADA
punhoBarra 49.8 50.3 BARRA
ventoNoCorpo 47.5 47.9 VENTO NO CORPO
proaBorda 38.5 38.9 FATIA DE CENÁRIO: o barco
maoQuadrilDentro 50.0 50.4 MÃO NO QUADRIL de pedro
maoQuadril2 49.95 50.2 MÃO NO QUADRIL de pedro
punhoContorno6 49.95 50.3 ENCOSTADA
maosDadasPunho 49.95 50.3 MÃOS DADAS NO PUNHO
levantaPouco13 49.8 50.7 LEVANTA: pedro sobe
levantaSemBase 49.4 50.7 não medido
verboSemFoco 10.5 10.8 VERBO SEM FOCO
geralRema 12.8 13.3 GERAL AGE
geralAjoelha 12.8 13.3 GERAL AGE
geralTitulo 64.5 64.8 GERAL no momento-título
proaBorda11 38.5 38.9 FATIA DE CENÁRIO: o barco
ouveDecl 52.0 52.3 DECLARAÇÃO FALTANDO
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=11.68 TB=18.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=3.42 TB=5.96 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de jesus'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/dips-sintetico; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac
