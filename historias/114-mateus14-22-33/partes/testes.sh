# sh historias/114-mateus14-22-33/partes/testes.sh : [v115: janelas refeitas para os tempos novos] cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/114-mateus14-22-33
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 31.0 31.4 jesus cortado
citado 22.45 22.85 citado
antebracoX 31.0 31.4 EM X
quadril 31.0 31.4 QUADRIL
cotoveloVira 30.9 31.4 COTOVELO
piscaChave 31.15 31.35 PISCA
fala 31.0 31.4 FALA com olhos
brilho 58.4 59.2 brilho
brilhoCorte 13.25 13.75 BRILHO salta
cabecaFora 35.0 35.4 cabeça fora
palmaVertical 31.0 31.4 PALMA VERTICAL
fatia 17.0 17.4 FATIA
maosDadas 17.0 17.4 MÃOS de
maoCabeca 57.5 57.9 na cabeça de
bracoT 31.0 31.4 BRAÇO EM T
grupoPouco 8.7 9.1 GRUPO
ceuFaixa 7.6 8.0 céu cinza
palmaBarba 31.0 31.4 PALMA de
altZero 31.0 31.4 _alt = 0
figRosto 57.5 57.9 FIGURANTE d4
jumpCut 29.9 30.4 JUMP CUT
maoCai 45.3 45.75 ERGUIDA cai
poseSalta 45.5 45.9 POSE salta
surge 16.1 17.3 SURGE
citadoEscondido 22.45 22.85 CITADO jesus
bracoEnganchado 17.0 17.4 braços enganchados
peitoBaixo 31.0 31.5 MÃO NO PEITO de jesus baixa
rostoFig 17.0 17.4 ROSTO de d4
translucido 17.0 17.4 TRANSLÚCIDO
tinge 60.8 62.0 COR DO ROSTO de jesus
tingeCorte 13.25 13.75 COR DO ROSTO de pedro
maoBarba 31.0 31.4 da própria cabeça
cabeca12 17.0 17.4 CABEÇAS DESENHADAS
rostoTodos 17.0 17.4 todos os cartões
objCortado 1.0 1.4 OBJETO-CHAVE
objBorda 1.0 1.4 a menos de 5%
olhar 22.1 22.3 OLHAR
sentado 7.6 8.0 SENTADO
figuraLuz 31.0 31.4 FIGURA DE LUZ
letra 31.0 31.4 TRAÇOS
maoMeio 31.0 31.6 regra 197
gotaAntes 31.0 31.4 antes da concha
darSalta 31.0 31.3 SALTA
receberSemConcha 31.0 31.5 concha
luzAntes 14.5 14.9 LUZ DIVINA fora
bebeVinho 17.0 17.4 BEBE o vinho
rubor 17.0 17.4 CORADO
caliceAlto 17.0 17.4 CÁLICE de pedro acima
semJato 17.0 17.4 FONTE sem
jatoLonge 17.0 17.4 JATO não termina
jatoSemConcha 17.0 17.4 CONCHA
bebeLonge 17.0 17.4 BEBER: a mão de pedro longe
bebeSeco 17.0 17.4 sem ÁGUA
gotaRosto 17.0 17.4 GOTA d'água no rosto
vendMoeda 17.0 17.4 VENDEDOR com as moedas
moedaSome 17.0 17.4 MOEDAS sumiram
semRecusa 17.0 17.4 RECUSA sem a palma
naoQueixo 17.0 17.4 QUEIXO
cestoCheio 17.0 17.4 CESTO VAZIO fora
cestoSorri 17.0 17.4 CESTO VAZIO com sorriso
ouveVira 52.0 52.4 OUVIR: pedro não olha
ouveReto 52.0 52.4 OUVIR: pedro sem erguer
almaSem 61.0 61.4 ALMA: o brilho
almaFrente 61.0 61.4 BRILHO DA ALMA
comeLonge 17.0 17.4 COME: o pão
semMordida 17.0 17.4 sem a MORDIDA
moedaDupla 17.0 17.4 MOEDAS em dois donos
gotasReta 31.0 31.4 FILA RETA
barbaPerto 17.0 17.4 contorno da própria cabeça
gola 31.0 31.5 GOLA
keysBuraco 30.0 30.4 fora da KEYS_I
gotaDisco 31.0 31.4 DISCO
bocaAntiga 17.0 17.4 contorno da própria cabeça
migalhaBoca 17.2 17.6 MIGALHAS caindo
arestaTorre 1.0 1.4 ARESTA
paoQueixo 17.0 17.4 encosta no queixo
semSolas 59.0 59.2 sem o marcador
ajoelhaBaixo 59.0 59.2 35°
ajoelhaSalta 58.4 58.8 AJOELHA de pedro SALTA
sentadoFrente 57.5 57.9 SENTADO
bordaV10 17.0 17.4 (< 5%: nomeado
cabeloMao 31.0 31.4 regra 199
maoEncosta 17.0 17.4 encostando
grupoGeralVerbo 8.7 9.1 isento como 'geral'
grupoSemAlt 8.7 9.1 sem _alt
grupoBaixo 8.7 9.1 da altura (regras 7/51)
contornoBarco 23.0 23.4 CONTORNO de o barco
contornoPedra 1.0 1.4 CONTORNO de pedra
pesFora 23.0 23.4 os PÉS de jesus
foraSuperficie 23.0 23.4 fora da superfície
noLago 17.0 17.4 NO LAGO
olhosAgua 45.2 45.5 os olhos de pedro na água
afundaSalta 44.6 44.9 AFUNDA de pedro SALTA
maosDadasPunho 49.3 49.7 MÃOS DADAS NO PUNHO
puxaAtras 49.3 49.7 PUNHO: jesus atrás
fantasmaVisto 25.0 25.4 FANTASMA
medoSorri 25.0 25.4 MEDO de d4 com SORRISO
medoErgue 17.0 17.4 MEDO de pedro com o braço ERGUIDO
ventoDepois 57.5 57.9 VENTO PARA
ondaParada 57.0 57.24 TRANSFORMADO a onda grande se moveu
jesusBravo 52.0 52.4 JESUS com cara
luaDisco 57.5 57.9 LUA em DISCO
geralReage 11.8 12.3 GERAL REAGE
altVisivel 47.5 47.9 ALTURA VISÍVEL de pedro
levantaPouco 49.2 50.1 LEVANTA: pedro
punhoContorno 49.1 49.7 ENCOSTADA
punhoBarra 49.3 49.7 BARRA
ventoNoCorpo 46.0 46.4 VENTO NO CORPO
proaBorda 37.5 37.9 FATIA DE CENÁRIO: o barco
maoQuadrilDentro 49.3 49.7 MÃO NO QUADRIL de pedro
maoQuadril2 49.28 49.5 MÃO NO QUADRIL de pedro
punhoContorno6 49.28 49.6 ENCOSTADA
maosDadasPunho 49.3 49.7 MÃOS DADAS NO PUNHO
levantaPouco13 49.2 50.1 LEVANTA: pedro sobe
levantaSemBase 49.1 50.1 não medido
verboSemFoco 9.6 9.9 VERBO SEM FOCO
geralRema 11.8 12.3 GERAL AGE
geralAjoelha 11.8 12.3 GERAL AGE
geralTitulo 60.5 60.8 GERAL no momento-título
proaBorda11 37.5 37.9 FATIA DE CENÁRIO: o barco
ouveDecl 52.0 52.3 DECLARAÇÃO FALTANDO
gestoQuadril2 51.35 51.5 MÃO NO QUADRIL de jesus
gestoReto 51.3 51.75 MÃO NO QUADRIL de jesus
maoBarriga 31.0 31.4 MÃO NA BARRIGA de jesus
bracoT474 47.5 47.9 BRAÇO EM T
cestoSem 3.3 3.6 sem o CESTO
cestoPequeno 3.3 3.6 < 10% da altura
cestoBorda 3.3 3.6 PÃO: o CESTO de a1 cortado
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=10.85 TB=16.1 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=3.90 TB=5.32 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de jesus'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/dips-sintetico; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac
