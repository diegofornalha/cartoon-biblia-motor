# sh historias/115-bom-pastor/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [115] os herdados de 110 mapeados para os planos desta história (close de Jesus = 18; o par de figuras = far1/far2 no 03; quem ajoelha/senta = pub1 no 21;
#   o objeto-chave = a ovelha do 08; o carregar = o pastor no 13/14) e os novos [115] no fim da lista
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/115-bom-pastor
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 38.5 38.9 jesus cortado
citado 9.5 9.9 citado
antebracoX 38.5 38.9 EM X
quadril 38.5 38.9 QUADRIL
cotoveloVira 38.6 39.1 COTOVELO
piscaChave 38.5 38.7 PISCA
fala 38.5 38.9 FALA com olhos
brilho 46.0 46.7 brilho
brilhoCorte 12.8 13.4 BRILHO salta
cabecaFora 31.5 31.9 cabeça fora
palmaVertical 38.5 38.9 PALMA VERTICAL
fatia 7.0 7.4 FATIA
maosDadas 7.0 7.4 MÃOS de
maoCabeca 7.0 7.4 na cabeça de
bracoT 38.5 38.9 BRAÇO EM T
grupoPouco 5.0 5.4 GRUPO
ceuFaixa 41.5 41.9 céu cinza
palmaBarba 38.5 38.9 PALMA de
altZero 38.5 38.9 _alt = 0
figRosto 7.0 7.4 FIGURANTE far2
jumpCut 31.0 31.5 JUMP CUT
maoCai 30.9 31.4 ERGUIDA cai
poseSalta 31.0 31.4 POSE salta
surge 7.0 8.0 SURGE
citadoEscondido 9.5 9.9 CITADO jesus
bracoEnganchado 7.0 7.4 braços enganchados
peitoBaixo 43.6 44.0 MÃO NO PEITO de pub1 baixa
rostoFig 7.0 7.4 ROSTO de far2
translucido 7.0 7.4 TRANSLÚCIDO
tinge 43.9 44.8 COR DO ROSTO de pub1
tingeCorte 10.8 11.2 COR DO ROSTO de pub1
maoBarba 38.5 38.9 da própria cabeça
cabeca12 7.0 7.4 CABEÇAS DESENHADAS
rostoTodos 7.0 7.4 todos os cartões
objCortado 18.6 19.0 OBJETO-CHAVE
olhar 13.1 13.8 OLHAR
sentado 1.0 1.4 SENTADO
figuraLuz 38.5 38.9 FIGURA DE LUZ
letra 38.5 38.9 TRAÇOS
maoMeio 38.7 39.3 regra 197
gotaAntes 38.5 38.9 antes da concha
darSalta 38.5 38.8 SALTA
receberSemConcha 38.5 39.0 concha
luzAntes 14.0 14.4 LUZ DIVINA fora
bebeVinho 7.0 7.4 BEBE o vinho
rubor 7.0 7.4 CORADO
caliceAlto 7.0 7.4 CÁLICE de far1 acima
semJato 7.0 7.4 FONTE sem
jatoLonge 7.0 7.4 JATO não termina
jatoSemConcha 7.0 7.4 CONCHA
bebeLonge 7.0 7.4 BEBER: a mão de far1 longe
bebeSeco 7.0 7.4 sem ÁGUA
gotaRosto 7.0 7.4 GOTA d'água no rosto
vendMoeda 7.0 7.4 VENDEDOR com as moedas
moedaSome 7.0 7.4 MOEDAS sumiram
semRecusa 7.0 7.4 RECUSA sem a palma
naoQueixo 7.0 7.4 QUEIXO
cestoCheio 7.0 7.4 CESTO VAZIO fora
cestoSorri 7.0 7.4 CESTO VAZIO com sorriso
ouveVira 50.7 51.1 OUVIR: pub1 não olha
ouveReto 50.7 51.1 OUVIR: pub1 sem erguer
almaSem 44.0 44.4 ALMA: o brilho
almaFrente 44.0 44.4 BRILHO DA ALMA
comeLonge 11.55 11.65 COME: o pão de jesus longe
semMordida 11.75 12.1 COME: o pão de jesus sem a MORDIDA
moedaDupla 7.0 7.4 MOEDAS em dois donos
gotasReta 38.5 38.9 FILA RETA
barbaPerto 7.0 7.4 contorno da própria cabeça
gola 43.6 44.0 GOLA
keysBuraco 15.5 15.9 fora da KEYS_I
gotaDisco 38.5 38.9 DISCO
bocaAntiga 7.0 7.4 contorno da própria cabeça
migalhaBoca 7.2 7.6 MIGALHAS caindo
arestaTorre 9.5 9.9 ARESTA
paoQueixo 7.0 7.4 encosta no queixo
semSolas 43.5 43.9 sem o marcador
ajoelhaBaixo 43.5 43.9 35°
ajoelhaSalta 43.6 44.1 AJOELHA de pub1 SALTA
sentadoFrente 43.5 43.9 SENTADO
bordaV10 7.0 7.4 (< 5%: nomeado
cabeloMao 14.0 14.4 regra 199
maoEncosta 7.0 7.4 encostando
arestaPorta 1.0 1.4 ARESTA
clamorSorri 43.5 43.9 SORRISO
clamorErgue 43.5 43.9 ERGUIDO acima
silencioFala 38.5 38.9 SILÊNCIO: jesus falando
empurra 9.5 9.9 MANDA EMBORA
jesusBravo 51.0 51.4 JESUS com cara
feSemSorriso 38.5 38.9 FÉ: jesus sem sorriso
altVisivel 4.5 4.9 ALTURA VISÍVEL de pub2 24
pequenoReage 33.8 34.4 PEQUENO REAGE: viz1 muda (expressão/olhar/cabeça/braços) com 24
ovelhaPequena 28.0 28.4 OVELHA protagonista pequena
ovelhaBorda 28.0 28.4 OVELHA protagonista cortada
ovelhaBordaLimite 28.0 28.4 interna da moldura (4.9% de lado)
ombroMaoLonge 31.5 31.9 OMBROS: a mão esquerda de pastor longe das patas (3.2%
ombroMaoEscondida 31.5 31.9 ESCONDIDA pelas patas
ombroCabeca 31.5 31.9 OMBROS: a cabeça
ombroFrente 31.5 31.9 NA FRENTE do cartão
bronca 28.3 28.7 BRONCA
pastorBravo 35.0 35.4 PASTOR com cara
festaSemSorriso 37.0 37.4 FESTA: viz1 sem sorriso
festaMaoAlta 37.0 37.4 FESTA: mão de viz2 erguida acima do ombro (v 454
semGracaSorri 40.6 41.0 SEM GRAÇA: far1 sorrindo
semGracaErgue 40.6 41.0 SEM GRAÇA: far2 de cabeça
arrependeTriste 44.75 45.05 ARREPENDE: pub1 não ergue
arrependeAntes 43.5 43.9 antes do arrependimento
cochichoEncosta 7.0 7.4 encostadas (vão 1.9%
cochichoLonge 7.0 7.4 LONGE (vão 5.3%
semMoldura 17.0 17.4 fora da MOLDURA
molduraFora 38.5 38.9 MOLDURA dourada fora
rebanhoReta 17.0 17.4 REBANHO em FILA
rebanhoCurva 17.0 17.4 REBANHO em FILA
rebanhoMoldura 17.0 17.4 menos de 5% da borda interna
bordaMoldura 17.0 17.4 pastor a 4.8% (52 px) da borda esquerda INTERNA da moldura (< 5%
objChaveMoldura 18.6 19.0 OBJETO-CHAVE ovelha a 4.9% da borda interna da moldura (< 5%)
cajadoMoldura 30.0 30.4 OBJETO cajado a 4.9%
cajadoCruza 30.0 30.4 OBJETO CRUZANDO a linha interna
pegaLonge 30.9 31.2 PEGAR: a mão esquerda de pastor a 3.2%
pegaEscondida 30.15 30.35 ESCONDIDA atrás
objetoCobreRosto 30.15 30.35 ROSTO/BARBA de pastor
objetoAtravessaCartao 30.15 30.35 ATRAVESSA o cartão
ovelhaPula 30.7 30.95 PASSA de
jesusPalpebra 38.5 38.9 pálpebras caídas
cajadoSome 23.5 23.9 CAJADO sumiu
luzCeuAntes 41.3 41.55 LUZ DIVINA fora do CÉU
cargaDor 35.0 35.4 carregada com cara de dor
pegaGrip 30.05 30.4 PEGAR: a mão DESENHADA de pastor a 2.6%
virilha 38.4 38.9 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilhaJuntas 38.4 38.9 JUNTAS abaixo do cinto (virilha) por 2
pupilaAlta 38.5 38.9 PUPILAS NO ALTO do olho de jesus (cima 0.31
portaFatiada 33.6 34.0 CENÁRIO FATIADO
pernaCor 30.4 30.7 TROCA DE COR
pernaForma 30.4 30.7 TROCA DE FORMA
pernaSome 30.4 30.7 pernas da ovelha de 4 para 3
rebanhoColuna 17.0 17.4 REBANHO em COLUNA
juntasPatas 31.5 32.0 JUNTAS no meio
virilha05 11.5 11.8 MÃO direita de jesus ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilha05janela 11.0 11.3 MÃO direita de jesus ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 5
apoioMao 30.05 30.4 OVELHA SEM APOIO
apoioOmbro 30.7 31.0 OVELHA SEM APOIO
apoioChao 18.6 19.0 OVELHA SEM APOIO
rebanhoLinha3 17.0 17.4 REBANHO em LINHA de 3 (regra 35: passos iguais, viradas para lados diferentes, passo ×1.14
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=22.5 TB=24.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de pastor no corte 09' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=19.48 TB=22.98 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de pastor'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# [115] o rebanho SEM o corte das ovelhas fatiadas pela borda (rebanho() lê o TESTE): a ovelha fatiada no 07/09 PRECISA acusar
r=$(TESTE=rebanhoCortado TA=16.36 TB=18.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 -i 'fatia\|cortad\|borda' | cut -c1-150); echo "rebanhoCortado => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
