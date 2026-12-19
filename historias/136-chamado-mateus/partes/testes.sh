# sh historias/136-chamado-mateus/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [136 rev 3] pilha186/pilha186Limite (G10: base de quem está atrás logo acima da cabeça de quem está na frente, no mesmo eixo)
#   [136 rev 2] o 17 é Jesus sozinho (CITA "ele" 36,95–37,40); o 22 (51,80–) é o plano de conjunto sem fala; luzBordaLimite (0,04 m)
#   [136 rev] ouveVira/ouveReto no 13 (Mateus ouve Jesus), surge com fa2 no 12, cabecaFora com Jesus no 17 (rev 3), jumpCut com a câmera nova do 13
#   planos usados: 04 (Jesus de pé de perto, 8,75–10,62), 12 (os dois fariseus de pé, 24,42–27,45), 16 (o fariseu de perto, 35,05–36,80), 18 (Jesus de perto, 38,25–42,25),
#   21 (o aberto final, 49,78–) e os planos próprios de cada regra
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/136-chamado-mateus
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 9.00 9.40 jesus cortado
citado 0.10 0.40 citado
antebracoX 9.00 9.40 EM X
quadril 9.00 9.40 QUADRIL
cotoveloVira 38.70 39.10 COTOVELO
piscaChave 9.45 9.55 PISCA
fala 9.00 9.40 FALA com olhos
brilho 50.1 50.9 brilho
brilhoCorte 15.20 15.90 BRILHO salta
cabecaFora 37.00 37.30 cabeça fora
palmaVertical 9.00 9.40 PALMA VERTICAL
fatia 25.00 25.25 fa2: FATIA
maosDadas 25.00 25.25 MÃOS de
maoCabeca 25.00 25.25 na cabeça de
bracoT 9.00 9.40 BRAÇO EM T
grupoPouco 50.10 50.40 GRUPO
ceuFaixa 9.00 9.40 céu cinza
palmaBarba 9.00 9.40 PALMA de
altZero 9.00 9.40 _alt = 0
figRosto 25.00 25.25 FIGURANTE fa2
jumpCut 30.40 31.30 JUMP CUT
maoCai 30.40 31.20 ERGUIDA cai
poseSalta 30.40 31.00 POSE salta
surge 24.80 25.20 SURGE
citadoEscondido 0.10 0.40 CITADO mateus
bracoEnganchado 25.00 25.25 braços enganchados
peitoBaixo 38.90 39.30 MÃO NO PEITO de jesus baixa
rostoFig 25.00 25.25 ROSTO de fa2
translucido 25.00 25.25 TRANSLÚCIDO
tinge 50.1 51.1 COR DO ROSTO de mateus
tingeCorte 8.70 8.80 COR DO ROSTO de jesus
maoBarba 9.00 9.40 da própria cabeça
cabeca12 25.00 25.25 CABEÇAS DESENHADAS
rostoTodos 25.00 25.25 todos os cartões
olhar 7.30 7.90 OLHAR
naoSemPalma 35.30 35.60 sem a palma
naoPsiu 35.30 35.60 perto da cabeça
olhoCorte 30.70 30.80 OLHO DESENHADO de jesus
olhoSobrancelha 6.35 6.45 OLHO DESENHADO de mateus
sentado 25.00 25.25 SENTADO
figuraLuz 9.00 9.40 FIGURA DE LUZ
letra 9.00 9.40 TRAÇOS
maoMeio 9.08 9.60 regra 197
gotaAntes 39.00 39.40 antes da concha
luzAntes 35.40 35.70 LUZ DIVINA fora
luzCedo 44.50 44.60 LUZ DIVINA fora
bebeVinho 25.00 25.25 BEBE o vinho
rubor 25.00 25.25 CORADO
caliceAlto 25.00 25.25 CÁLICE de fa1 acima
semJato 25.00 25.25 FONTE sem
jatoLonge 25.00 25.25 JATO não termina
jatoSemConcha 25.00 25.25 CONCHA
bebeLonge 25.00 25.25 BEBER: a mão de fa1 longe
bebeSeco 25.00 25.25 sem ÁGUA
gotaRosto 25.00 25.25 GOTA d'água no rosto
vendMoeda 25.00 25.25 VENDEDOR com as moedas
moedaSome 25.00 25.25 MOEDAS sumiram
semRecusa 25.00 25.25 RECUSA sem a palma
naoQueixo 25.00 25.25 QUEIXO
cestoCheio 25.00 25.25 CESTO VAZIO fora
cestoSorri 25.00 25.25 CESTO VAZIO com sorriso
ouveVira 28.00 28.40 OUVIR: mateus não olha
ouveReto 28.00 28.40 OUVIR: mateus sem erguer
almaSem 50.20 50.50 ALMA: o brilho
almaFrente 50.20 50.50 BRILHO DA ALMA
comeLonge 25.00 25.25 COME: o pão
semMordida 25.00 25.25 sem a MORDIDA
moedaDupla 25.00 25.25 MOEDAS em dois donos
gotasReta 39.00 39.40 FILA RETA
barbaPerto 25.00 25.25 contorno da própria cabeça
gola 38.90 39.30 GOLA
keysBuraco 9.30 9.80 fora da KEYS_I
gotaDisco 39.00 39.40 DISCO
bocaAntiga 25.00 25.25 contorno da própria cabeça
migalhaBoca 24.90 25.30 MIGALHAS caindo
arestaTorre 35.40 35.70 ARESTA
muroPonta 35.40 35.70 ARESTA
paoQueixo 25.00 25.25 encosta no queixo
semSolas 31.00 31.40 sem o marcador
ajoelhaBaixo 9.00 9.40 35°
ajoelhaSalta 9.00 9.40 AJOELHA de jesus SALTA
sentadoFrente 50.10 50.50 SENTADO
bordaV10 25.00 25.25 (< 5%: nomeado
borda04 25.00 25.25 (< 5%: nomeado
cabeloMao 9.00 9.40 regra 199
maoEncosta 25.00 25.25 encostando
arestaPorta 35.40 35.80 ARESTA
jesusBravo 38.70 39.10 JESUS com cara
arcoCabeca 28.00 28.30 ARCO escuro
luzFraca 45.50 45.80 LUZ DO PAI fraca
luzBorda 45.00 45.50 atravessa o chão
luzBordaLimite 45.00 45.50 a borda de baixo da peça a 0.04 m
pilha186 50.10 50.40 PILHA: c1
pilha186Limite 50.10 50.40 PILHA: c1 com a base a 2.6%
luzHaloDentro 45.50 45.80 LUZ DO PAI fraca no halo
luzDois 45.50 45.80 LUZ DO PAI também
pedraCabeca 9.00 9.30 PEDRA rente
serioSorri 9.00 9.30 SÉRIO
cotoveloDentro 35.45 35.75 COTOVELO PARA DENTRO
ameiaRente 35.40 35.70 AMEIAS do muro rentes
medo 35.40 35.65 MEDO
bracoMenor 9.00 9.60 BRAÇO em "<"
bracoMenorLimite 9.00 9.60 BRAÇO em "<"
copaCabeca 9.00 9.40 COPA de arbusto atrás da cabeça de jesus
copaCabecaLimite 9.00 9.40 COPA de arbusto atrás da cabeça de jesus
maoPeito 35.40 35.70 MÃO NO PEITO de fa1
maoPeitoLimite 35.40 35.70 MÃO NO PEITO de fa1
costas 15.60 16.10 DE COSTAS
costasLimite 15.60 16.10 DE COSTAS
contraMao 16.00 16.40 CONTRÁRIO
segueFrente 16.20 16.60 SEGUIR: mateus
ombros 9.00 9.40 DUAS palmas
ombros1 9.00 9.40 palma para cima no QUADRIL
mercFora 25.00 25.30 fora da MOLDURA
molduraMistura 28.00 28.30 MOLDURA com
moedaGrande 25.12 25.20 MOEDA 3D com
moedaParada 25.30 25.60 parada ou subindo
moedaAlegre 25.00 25.30 MOEDAS com ALEGRIA
moedaSem 25.00 25.30 sem as moedas
molduraBorda 35.40 35.70 da borda INTERNA
recuaPouco 14.95 15.25 RECUO: mateus só
recuaCabeca 14.95 15.25 sem baixar a cabeça
maoLonge 25.00 25.25 longe do braço
maoAlta 25.00 25.25 alta demais
bracoEsticado 25.00 25.25 ESTICADO
maoSalta 9.20 9.45 MÃO esquerda de jesus SALTA
maoSaltaLimite 9.20 9.45 MÃO esquerda de jesus SALTA 5.2
bracosW 9.00 9.40 BRAÇOS EM W
punhosW 9.00 9.40 PUNHOS ALTOS EM W
punhosWLimite 9.00 9.30 PUNHOS ALTOS EM W: jesus com as duas mãos altas no peito, cada uma do seu lado, por 4
contraOlhar 34.90 35.30 CONTRAPLANO: fa1
contraLimite 34.90 35.30 CONTRAPLANO: fa1 não olha para o lado de jesus (look -0.29
levantaCedo 13.20 13.50 LEVANTA: mateus já de pé
levantaSalta 13.80 14.10 LEVANTA de mateus SALTA
levantaPoucoLimite 13.60 14.40 sobe só 14.5
sentaCedo 22.50 22.90 SENTANDO: m1 já ajoelhado
sentaSalta 23.10 23.40 SENTANDO: o ajoelhar de m1 SALTA
moedaFica 15.05 15.30 MOEDA na mão de Mateus depois
moedaCai 14.00 14.30 MOEDAS do posto fora do tampo
moedaLongeLimite 3.90 4.25 MOEDA levada a 3.2
palmaFechada 10.00 10.30 não está aberta
palmaAltaLimite 10.00 10.30 fora da altura do peito (v 467
palmaT 10.00 10.30 cotovelo erguido
palmaContra 10.00 10.30 lado CONTRÁRIO do alvo
fariseuRaiva 28.00 28.30 FARISEU fa1 com cara
jesusConvencido 33.50 33.80 JESUS com 'calmo'
ternuraSem 45.60 45.90 TERNURA: jesus com
ternuraLimite 45.60 45.90 TERNURA: jesus não olha para quem está à mesa (look -0.29
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 13 → 14 com a câmera do fim do 13, 25 cm ao lado, no começo do 14)
r=$(TESTE=jumpCut78 TA=29.50 TB=32.00 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=6.40 TB=8.75 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de d4'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d "${SCRATCH:?defina SCRATCH=<a pasta de rascunho de quem roda os testes>}/dips.XXXX"); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
