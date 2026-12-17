# sh historias/122-isaias22-chave/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [122] os herdados de 115 mapeados para os planos desta história (close de Jesus → close de Sobna no 02; o par de fariseus → cort1/cort2 no 17; o publicano → pv1
#   no 19; o pastor → Eliacim; o objeto-chave → a chave do 09/11) e os novos [122] no fim da lista. Os casos da ovelha/rebanho/parábola saíram com as regras deles
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/122-isaias22-chave
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 4.0 4.4 sobna cortado
citado 0.1 0.4 citado
antebracoX 4.0 4.4 EM X
quadril 4.0 4.4 QUADRIL
cotoveloVira 4.1 4.6 COTOVELO
piscaChave 4.0 4.2 PISCA
fala 4.0 4.4 FALA com olhos
brilho 26.0 26.7 brilho
brilhoCorte 14.0 14.6 BRILHO salta
cabecaFora 24.0 24.4 cabeça fora
palmaVertical 4.0 4.4 PALMA VERTICAL
fatia 45.8 46.2 FATIA
maosDadas 45.8 46.2 MÃOS de
maoCabeca 45.8 46.2 na cabeça de
bracoT 4.0 4.4 BRAÇO EM T
grupoPouco 26.0 26.4 GRUPO
ceuFaixa 26.0 26.4 céu cinza
palmaBarba 4.0 4.4 PALMA de
altZero 4.0 4.4 _alt = 0
figRosto 45.8 46.2 FIGURANTE cort2
jumpCut 23.4 23.9 JUMP CUT
maoCai 23.4 23.9 ERGUIDA cai
poseSalta 23.4 23.8 POSE salta
surge 45.6 46.6 SURGE
citadoEscondido 0.1 0.4 CITADO sobna
bracoEnganchado 45.8 46.2 braços enganchados
peitoBaixo 52.7 53.1 MÃO NO PEITO de pv1 baixa
rostoFig 45.8 46.2 ROSTO de cort2
translucido 45.8 46.2 TRANSLÚCIDO
tinge 53.0 53.9 COR DO ROSTO de pv1
tingeCorte 8.0 8.4 COR DO ROSTO de sobna
maoBarba 4.0 4.4 da própria cabeça
cabeca12 45.8 46.2 CABEÇAS DESENHADAS
rostoTodos 45.8 46.2 todos os cartões
objCortado 24.7 25.1 OBJETO-CHAVE
olhar 6.1 6.8 OLHAR
sentado 1.0 1.4 SENTADO
figuraLuz 4.0 4.4 FIGURA DE LUZ
letra 4.0 4.4 TRAÇOS
maoMeio 4.2 4.8 regra 197
gotaAntes 4.0 4.4 antes da concha
darSalta 4.0 4.3 SALTA
receberSemConcha 4.0 4.5 concha
luzAntes 4.0 4.4 LUZ DIVINA fora
bebeVinho 45.8 46.2 BEBE o vinho
rubor 45.8 46.2 CORADO
caliceAlto 45.8 46.2 CÁLICE de cort1 acima
semJato 45.8 46.2 FONTE sem
jatoLonge 45.8 46.2 JATO não termina
jatoSemConcha 45.8 46.2 CONCHA
bebeLonge 45.8 46.2 BEBER: a mão de cort1 longe
bebeSeco 45.8 46.2 sem ÁGUA
gotaRosto 45.8 46.2 GOTA d'água no rosto
vendMoeda 45.8 46.2 VENDEDOR com as moedas
moedaSome 45.8 46.2 MOEDAS sumiram
semRecusa 45.8 46.2 RECUSA sem a palma
naoQueixo 45.8 46.2 QUEIXO
cestoCheio 45.8 46.2 CESTO VAZIO fora
cestoSorri 45.8 46.2 CESTO VAZIO com sorriso
ouveVira 48.0 48.4 OUVIR: sobna não olha
ouveReto 48.0 48.4 OUVIR: sobna sem erguer
almaSem 53.1 53.5 ALMA: o brilho
almaFrente 53.1 53.5 BRILHO DA ALMA
moedaDupla 45.8 46.2 MOEDAS em dois donos
gotasReta 4.0 4.4 FILA RETA
barbaPerto 45.8 46.2 contorno da própria cabeça
gola 52.7 53.1 GOLA
keysBuraco 15.5 15.9 fora da KEYS_I
gotaDisco 4.0 4.4 DISCO
bocaAntiga 45.8 46.2 contorno da própria cabeça
migalhaBoca 46.0 46.4 MIGALHAS caindo
arestaTorre 26.0 26.4 ARESTA
paoQueixo 45.8 46.2 encosta no queixo
semSolas 52.6 53.0 sem o marcador
ajoelhaBaixo 52.6 53.0 35°
ajoelhaSalta 52.7 53.2 AJOELHA de pv1 SALTA
sentadoFrente 52.6 53.0 SENTADO
bordaV10 45.8 46.2 (< 5%: nomeado
cabeloMao 44.0 44.4 regra 199
maoEncosta 45.8 46.2 encostando
arestaPorta 33.0 33.4 ARESTA
clamorSorri 52.6 53.0 SORRISO
clamorErgue 52.6 53.0 ERGUIDO acima
silencioFala 4.0 4.4 SILÊNCIO: sobna falando
empurra 45.8 46.2 MANDA EMBORA
feSemSorriso 4.0 4.4 FÉ: sobna sem sorriso
altVisivel 26.0 26.4 ALTURA VISÍVEL de pv2 24
pequenoReage 51.9 52.5 PEQUENO REAGE: cort2 muda (expressão/olhar/cabeça/braços) com 24
cargaDor 24.4 24.8 carregada com cara de dor
festaSemSorriso 53.0 53.4 FESTA: pv1 sem sorriso
festaMaoAlta 53.0 53.4 FESTA: mão de cort2 erguida acima do ombro (v 454
cochichoEncosta 45.8 46.2 COCHICHO com as cabeças encostadas (vão 1.9%
cochichoLonge 45.8 46.2 COCHICHO com as cabeças LONGE (vão 5.3%
pegaGrip 24.3 24.6 PEGAR: a mão DESENHADA de eliacim a 2.6%
virilha 3.9 4.4 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilhaJuntas 3.9 4.4 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 4.0 4.4 PUPILAS NO ALTO do olho de sobna (cima 0.31
portaFatiada 33.0 33.4 CENÁRIO FATIADO
chaveCor 30.4 30.7 TROCA DE COR
chaveForma 30.4 30.7 TROCA DE FORMA
chaveSome 30.4 30.7 peças da chave de
objChaveBorda 24.7 25.1 OBJETO-CHAVE chave a 3.
luzFraca 9.0 9.3 LUZ DO SENHOR que não se vê
feixeCabeca 9.0 9.3 FEIXE atrás da cabeça de sobna (vão 0.9%
chaveSolta 30.0 30.3 CHAVE SOLTA: a mão desenhada de eliacim a 2.6%
chaveCabeca 31.9 32.2 CHAVE encostada na CABEÇA de eliacim (1.4%
portaSozinha 33.7 34.0 PORTA SE MOVE SEM A CHAVE NA FECHADURA: a ponta da chave a 3.1%
outroNaPorta 33.0 33.3 OUTRO NA PORTA: a mão de cort1 a 5.9%
estacaSemLuz 39.5 41.0 ESTACA ENTRA sem a luz chegar
estacaParada 41.3 41.6 ESTACA NÃO ENTROU: 44.0 cm
estacaRasa 41.3 41.6 ESTACA NÃO ENTROU: 2.2 cm
sobnaChora 48.0 48.3 SOBNA HUMILHADO/EXALTADO: cara 'chora'
sobnaBravo 48.0 48.3 SOBNA HUMILHADO/EXALTADO: cara 'angry'
encostaSobna 20.0 20.3 ENCOSTA em SOBNA
eliacimBravo 42.0 42.3 ELIACIM com cara de raiva
mantoVolta 12.7 12.9 MANTO de volta em SOBNA
mantoCedo 22.6 22.8 MANTO vestido em ELIACIM antes
bracoPeito 30.0 30.3 BRAÇO NASCE DO PEITO: eliacim direito (cotovelo 31 px para dentro do ombro, a mão 41 px
bracoTLargo 4.0 4.4 BRAÇO EM T (cotovelo v 489
feixeOutro 27.0 27.3 FEIXE sobre pv1, que não é o dono dele (vão 0.9%
peitoBaixo17 46.4 46.7 MÃO NO PEITO de cort2 baixa: 0.66
chaveBorda19 53.0 53.3 CHAVE NA MÃO de eliacim a 4.9% da borda
estacaSolta 38.5 38.8 OBJETO SEM APOIO: a ponta da estaca 0.5 cm
faiscaFila 39.9 40.2 FAÍSCAS EM FILA (desvio mediano 1.4%
tronoFatia 44.0 44.3 CENÁRIO FATIADO pela borda: o trono (de -1.0%
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=22.5 TB=24.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de eliacim no corte 08' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=47.2 TB=51.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de sobna'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
