# sh historias/127-jeremias20-fogo/partes/testes.sh : cada caso de testeQuebra() (p_teste127.js) PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [127] os herdados de 122/115/110/107 mapeados para os planos desta história (o close de Sobna → o close de Jeremias no 03; o par cort1/cort2 → cort1/pv1 no 07;
#   pv1 do 19 → pv1 do 15; o grupo do 10 → o povo do 06) e os novos [127] NO LIMITE no fim da lista. Os casos das peças de 122 (chave, manto, porta, estaca, faíscas,
#   trono) saíram com as regras delas
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/127-jeremias20-fogo
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 6.5 6.9 jeremias cortado
citado 0.1 0.4 citado
antebracoX 6.5 6.9 EM X
quadril 6.5 6.9 QUADRIL
cotoveloVira 6.6 7.1 COTOVELO
piscaChave 6.1 6.3 PISCA
fala 6.5 6.9 FALA com olhos
brilho 14.7 15.2 brilho
brilhoCorte 16.0 16.6 BRILHO salta
cabecaFora 33.0 33.4 cabeça fora
palmaVertical 6.5 6.9 PALMA VERTICAL
fatia 17.0 17.4 FATIA
maosDadas 17.0 17.4 MÃOS de
maoCabeca 17.0 17.4 na cabeça de
bracoT 6.5 6.9 BRAÇO EM T
grupoPouco 15.0 15.4 GRUPO
ceuFaixa 15.0 15.4 céu cinza
palmaBarba 6.5 6.9 PALMA de
altZero 6.5 6.9 _alt = 0
figRosto 17.0 17.4 FIGURANTE pv1
jumpCut 27.3 27.9 JUMP CUT
maoCai 27.2 27.8 ERGUIDA cai
poseSalta 27.4 27.8 POSE salta
surge 16.4 17.4 SURGE
citadoEscondido 0.1 0.4 CITADO jeremias
bracoEnganchado 17.0 17.4 braços enganchados
peitoBaixo 38.6 39.0 MÃO NO PEITO de jeremias baixa
rostoFig 17.0 17.4 ROSTO de pv1
translucido 17.0 17.4 TRANSLÚCIDO
tinge 44.0 44.9 COR DO ROSTO de pv1
tingeCorte 8.0 8.4 COR DO ROSTO de jeremias
maoBarba 6.5 6.9 da própria cabeça
cabeca12 17.0 17.4 CABEÇAS DESENHADAS
rostoTodos 17.0 17.4 todos os cartões
olhar 13.1 13.9 OLHAR
sentado 1.0 1.4 SENTADO
figuraLuz 6.5 6.9 FIGURA DE LUZ
letra 6.5 6.9 TRAÇOS
maoMeio 6.6 7.2 regra 197
gotaAntes 6.5 6.9 antes da concha
darSalta 6.5 6.8 SALTA
receberSemConcha 6.5 7.0 concha
luzAntes 28.0 28.4 LUZ DIVINA fora
luzCedo 3.0 3.4 LUZ DIVINA fora
bebeVinho 17.0 17.4 BEBE o vinho
rubor 17.0 17.4 CORADO
caliceAlto 17.0 17.4 CÁLICE de cort1 acima
semJato 17.0 17.4 FONTE sem
jatoLonge 17.0 17.4 JATO não termina
jatoSemConcha 17.0 17.4 CONCHA
bebeLonge 17.0 17.4 BEBER: a mão de cort1 longe
bebeSeco 17.0 17.4 sem ÁGUA
gotaRosto 17.0 17.4 GOTA d'água no rosto
vendMoeda 17.0 17.4 VENDEDOR com as moedas
moedaSome 17.0 17.4 MOEDAS sumiram
semRecusa 17.0 17.4 RECUSA sem a palma
naoQueixo 17.0 17.4 QUEIXO
cestoCheio 17.0 17.4 CESTO VAZIO fora
cestoSorri 17.0 17.4 CESTO VAZIO com sorriso
ouveVira 47.5 47.9 OUVIR: jeremias não olha
ouveReto 47.5 47.9 OUVIR: jeremias sem erguer
almaSem 44.0 44.4 ALMA: o brilho
almaFrente 44.0 44.4 BRILHO DA ALMA
moedaDupla 17.0 17.4 MOEDAS em dois donos
gotasReta 6.5 6.9 FILA RETA
barbaPerto 17.0 17.4 contorno da própria cabeça
gola 38.6 39.0 GOLA
keysBuraco 21.7 22.1 fora da KEYS_I
gotaDisco 6.5 6.9 DISCO
bocaAntiga 17.0 17.4 contorno da própria cabeça
migalhaBoca 17.2 17.6 MIGALHAS caindo
arestaTorre 15.0 15.4 ARESTA
paoQueixo 17.0 17.4 encosta no queixo
semSolas 44.0 44.4 sem o marcador
ajoelhaBaixo 44.0 44.4 35°
ajoelhaSalta 44.1 44.6 AJOELHA de pv1 SALTA
sentadoFrente 44.0 44.4 SENTADO
bordaV10 17.0 17.4 (< 5%: nomeado
cabeloMao 44.0 44.4 regra 199
maoEncosta 17.0 17.4 encostando
clamorSorri 22.0 22.4 SORRISO
clamorErgue 22.0 22.4 ERGUIDO acima
silencioFala 6.5 6.9 SILÊNCIO: jeremias falando
empurra 17.0 17.4 MANDA EMBORA
feSemSorriso 6.5 6.9 FÉ: jeremias sem sorriso
altVisivel 15.0 15.4 ALTURA VISÍVEL de pv3 24
pequenoReage 14.6 15.2 PEQUENO REAGE: pv3 muda (expressão/olhar/cabeça/braços) com 24
festaSemSorriso 44.0 44.4 FESTA: pv1 sem sorriso
festaMaoAlta 44.0 44.4 FESTA: mão de cort1 erguida acima do ombro (v 454
cochichoEncosta 17.0 17.4 COCHICHO com as cabeças encostadas (vão 1.9%
cochichoLonge 17.0 17.4 COCHICHO com as cabeças LONGE (vão 5.3%
virilha 6.5 7.0 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilhaJuntas 6.5 7.0 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 6.5 6.9 PUPILAS NO ALTO do olho de jeremias (cima 0.31
luzFraca 9.0 9.3 LUZ DO SENHOR que não se vê
feixeCabeca 9.0 9.3 FEIXE atrás da cabeça de jeremias (vão 0.9%
feixeOutro 9.0 9.3 FEIXE sobre pv1, que não é o dono dele (vão 0.9%
peitoBaixo17 38.6 38.9 MÃO NO PEITO de jeremias baixa: 0.66
bracoPeito 6.5 6.9 BRAÇO NASCE DO PEITO: jeremias direito (cotovelo 31 px para dentro do ombro, a mão 41 px
bracoTLargo 6.5 6.9 BRAÇO EM T (cotovelo v 489
fogoFraco 36.0 36.3 FOGO NO PEITO que não se vê (ganho máximo 3
fogoAlto 38.6 38.9 FOGO SOBE À CABEÇA de jeremias: o topo visível 0.2%
fogoFrente 38.6 38.9 FOGO NA FRENTE do cartão de jeremias
zombaRaiva 26.2 26.5 ZOMBARIA AGRESSIVA: cort1
zombaAlto 15.3 15.6 ZOMBARIA: o dedo de pv3 fora da altura do peito (v 479
zombaCotovelo 15.3 15.6 ZOMBARIA: o cotovelo de pv3 na altura do ombro ou acima (v 469
zombaLado 26.2 26.5 ZOMBARIA: cort1 aponta para o lado oposto de jeremias
zombaPerto 26.2 26.5 ZOMBARIA: a mão de cort1 a 7.9% da cabeça de Jeremias
clamaDobrado 22.0 22.3 CLAMOR: o braço de jeremias dobrado (149°
clamaDesvio 22.0 22.3 CLAMOR: jeremias não aponta para a cidade (desvio 3
clamaBaixo 22.0 22.3 CLAMOR: a mão de jeremias fora da altura do ombro (v 501
clamaCalmo 22.0 22.3 CLAMOR: jeremias sem a cara de alarme
bocaSalta 33.7 33.9 MÃO direita de jeremias SALTA 5.1%
bracosW 38.5 38.7 BRAÇOS EM W: jeremias
punhosW 38.4 38.8 PUNHOS ALTOS EM W: jeremias com as duas mãos altas no peito, cada uma do seu lado, por 4
contraOlha 12.95 14.6 CONTRAPLANO: cort1 não olha
bocaFalsa 33.0 33.3 MÃO NA BOCA declarada e não desenhada em jeremias
escutaRi 47.5 47.8 ESCUTA: cort1 ainda ri
escutaAponta 47.5 47.8 ESCUTA: cort1 ainda aponta
escutaOlha 47.5 47.8 ESCUTA: cort1 não olha para Jeremias (look -0.29
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=26.8 TB=28.3 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de jeremias no corte 09' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=29.9 TB=32.7 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de jeremias'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
