# sh historias/132-ezequiel33-atalaia/partes/testes.sh : cada caso de testeQuebra() (p_teste132.js) PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [132] os herdados de 127/122/115/110/107 mapeados para os planos desta história (o close de Jeremias do 03 → o close de Ezequiel no alto da torre, 07; o par e o
#   povo de 127 → o povo do 06; o plano da luz do 04 → o 02; o 16 de Jeremias com cort1 → o 15 com o ímpio) e os novos [132] NO LIMITE no fim da lista. Os casos do
#   fogo, da zombaria, do clamor próprio de 127 e da escuta saíram com as regras deles. [revisão v133] saíram os da mão na boca (bocaFalsa/caladoFala: a B3 saiu);
#   entraram maoSalta (B1 no 11) e os cinco do QUIETO (Q1 no 09)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/132-ezequiel33-atalaia
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 12.6 13.0 ezequiel cortado
citado 0.1 0.4 citado
antebracoX 12.6 13.0 EM X
quadril 12.6 13.0 QUADRIL
cotoveloVira 12.7 13.2 COTOVELO
piscaChave 12.98 13.2 PISCA
fala 12.6 13.0 FALA com olhos
brilho 10.4 11.2 brilho
brilhoCorte 11.6 12.3 BRILHO salta
cabecaFora 33.0 33.4 cabeça fora
palmaVertical 12.6 13.0 PALMA VERTICAL
fatia 10.9 11.3 FATIA
maosDadas 10.9 11.3 MÃOS de
maoCabeca 10.9 11.3 na cabeça de
bracoT 12.6 13.0 BRAÇO EM T
grupoPouco 10.9 11.3 GRUPO
ceuFaixa 10.9 11.3 céu cinza
palmaBarba 12.6 13.0 PALMA de
altZero 12.6 13.0 _alt = 0
figRosto 10.9 11.3 FIGURANTE pv1
jumpCut 9.0 9.5 JUMP CUT
maoCai 8.9 9.4 ERGUIDA cai
poseSalta 9.1 9.5 POSE salta
surge 10.4 11.2 SURGE
citadoEscondido 0.1 0.4 CITADO ezequiel
bracoEnganchado 10.9 11.3 braços enganchados
peitoBaixo 41.0 41.4 MÃO NO PEITO de ezequiel baixa
rostoFig 10.9 11.3 ROSTO de pv1
translucido 10.9 11.3 TRANSLÚCIDO
tinge 10.4 11.3 COR DO ROSTO de pv1
tingeCorte 9.0 9.4 COR DO ROSTO de ezequiel
maoBarba 12.6 13.0 da própria cabeça
cabeca12 10.9 11.3 CABEÇAS DESENHADAS
rostoTodos 10.9 11.3 todos os cartões
olhar 7.2 7.9 OLHAR
sentado 1.0 1.4 SENTADO
figuraLuz 12.6 13.0 FIGURA DE LUZ
letra 12.6 13.0 TRAÇOS
maoMeio 12.7 13.3 regra 197
gotaAntes 12.6 13.0 antes da concha
darSalta 12.6 12.9 SALTA
receberSemConcha 12.6 13.1 concha
luzAntes 12.6 13.0 LUZ DIVINA fora
luzCedo 2.3 2.8 LUZ DIVINA fora
bebeVinho 10.9 11.3 BEBE o vinho
rubor 10.9 11.3 CORADO
caliceAlto 10.9 11.3 CÁLICE de cort1 acima
semJato 10.9 11.3 FONTE sem
jatoLonge 10.9 11.3 JATO não termina
jatoSemConcha 10.9 11.3 CONCHA
bebeLonge 10.9 11.3 BEBER: a mão de cort1 longe
bebeSeco 10.9 11.3 sem ÁGUA
gotaRosto 10.9 11.3 GOTA d'água no rosto
vendMoeda 10.9 11.3 VENDEDOR com as moedas
moedaSome 10.9 11.3 MOEDAS sumiram
semRecusa 10.9 11.3 RECUSA sem a palma
naoQueixo 10.9 11.3 QUEIXO
cestoCheio 10.9 11.3 CESTO VAZIO fora
cestoSorri 10.9 11.3 CESTO VAZIO com sorriso
ouveVira 29.0 29.4 OUVIR: ezequiel não olha
ouveReto 29.0 29.4 OUVIR: ezequiel sem erguer
almaSem 10.9 11.3 ALMA: o brilho
almaFrente 10.9 11.3 BRILHO DA ALMA
moedaDupla 10.9 11.3 MOEDAS em dois donos
gotasReta 12.6 13.0 FILA RETA
barbaPerto 10.9 11.3 contorno da própria cabeça
gola 41.0 41.4 GOLA
keysBuraco 17.7 18.1 fora da KEYS_I
gotaDisco 12.6 13.0 DISCO
bocaAntiga 10.9 11.3 contorno da própria cabeça
migalhaBoca 10.8 11.3 MIGALHAS caindo
arestaTorre 10.9 11.3 ARESTA
paoQueixo 10.9 11.3 encosta no queixo
semSolas 10.9 11.3 sem o marcador
ajoelhaBaixo 10.9 11.3 35°
ajoelhaSalta 10.8 11.2 AJOELHA de pv1 SALTA
sentadoFrente 10.9 11.3 SENTADO
bordaV10 10.9 11.3 (< 5%: nomeado
cabeloMao 10.9 11.3 regra 199
maoEncosta 10.9 11.3 encostando
clamorSorri 39.0 39.4 SORRISO
clamorErgue 39.0 39.4 ERGUIDO acima
silencioFala 12.6 13.0 SILÊNCIO: ezequiel falando
empurra 10.9 11.3 MANDA EMBORA
feSemSorriso 12.6 13.0 FÉ: ezequiel sem sorriso
altVisivel 10.9 11.3 ALTURA VISÍVEL de pv3 24
pequenoReage 10.6 11.3 PEQUENO REAGE: pv3
festaSemSorriso 10.9 11.3 FESTA: pv1 sem sorriso
festaMaoAlta 10.9 11.3 FESTA: mão de cort1 erguida acima do ombro (v 454
cochichoEncosta 10.9 11.3 COCHICHO com as cabeças encostadas (vão 1.9%
cochichoLonge 10.9 11.3 COCHICHO com as cabeças LONGE (vão 5.3%
virilha 12.6 13.1 ABAIXO DO CINTO na frente do corpo
virilhaJuntas 12.6 13.1 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 12.6 13.0 PUPILAS NO ALTO do olho de ezequiel (cima 0.31
luzFraca 4.5 4.8 LUZ DO SENHOR que não se vê
feixeCabeca 4.5 4.8 FEIXE atrás da cabeça de ezequiel (vão 0.9%
feixeOutro 4.5 4.8 FEIXE sobre pv1, que não é o dono dele (vão 0.9%
peitoBaixo17 41.0 41.3 MÃO NO PEITO de ezequiel baixa: 0.66
bracoPeito 12.6 13.0 BRAÇO NASCE DO PEITO: ezequiel direito (cotovelo 31 px para dentro do ombro, a mão 41 px
bracoTLargo 12.6 13.0 BRAÇO EM T (cotovelo v 489
bracosW 12.6 12.9 BRAÇOS EM W: ezequiel
punhosW 12.6 13.0 PUNHOS ALTOS EM W: ezequiel com as duas mãos altas no peito, cada uma do seu lado, por 4
maoSalta 20.5 20.75 MÃO direita de ezequiel SALTA 5.1%
quietoFala 17.8 18.2 QUIETO: ezequiel fala
quietoMao 17.8 18.2 QUIETO: ezequiel com a mão erguida ou na boca
quietoOlha 17.8 18.2 QUIETO: ezequiel não desvia o olhar da estrada (look 0.29)
quietoCabeca 17.8 18.2 QUIETO: a cabeça de ezequiel não vira para longe (cabeca 2.9)
quietoQueixo 17.8 18.2 QUIETO: ezequiel sem baixar o rosto (queixo 0.14
torreFora 7.5 7.8 TORRE: ezequiel fora do patamar (o pé a 6.01
torreTronco 7.5 7.8 TORRE: as ameias cobrem 31% do tronco de ezequiel
avisoPalma 28.2 28.6 AVISO: a mão de ezequiel sem a palma para cima
avisoAlto 28.2 28.6 AVISO: a mão de ezequiel fora da altura do peito (v 519)
avisoLado 28.2 28.6 AVISO: a mão de ezequiel não vai para o lado de impio (3.9%
avisoMudo 28.2 28.6 AVISO: ezequiel não fala
avisoPerto 28.2 28.6 AVISO: a mão de ezequiel a 7.9% da cabeça de impio
viraOlha 30.8 31.1 VIRA O ROSTO: impio ainda olha para ezequiel (look -0.29)
viraCabeca 30.8 31.1 VIRA O ROSTO: a cabeça de impio não gira (cabeca -2.9)
viraRi 30.8 31.1 VIRA O ROSTO: impio com cara de alegre
olhaQueixo 21.35 21.7 OLHA A MÃO: ezequiel sem baixar o rosto (queixo 0.29
olhaLado 21.35 21.7 OLHA A MÃO: ezequiel não olha para a mão (look 0.29)
olhaSem 21.35 21.7 OLHA A MÃO: ezequiel sem a mão em concha
olharCasado 14.0 14.9 OLHAR CASADO: Ezequiel no 07 tenso não olha para o lado de onde o ímpio vem (look -0.29)
ceuNuvem 18.4 18.8 CÉU muda de cor no mesmo lugar e hora (Δ 3
L
# a partida/travessia (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=8.6 TB=9.9 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de ezequiel no corte 04' | cut -c1-170); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=26.25 TB=27.7 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de ezequiel'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 198 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
