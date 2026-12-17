# sh historias/116-assuncao-maria/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [116] os herdados de 115 mapeados para os planos desta história (o close = Maria no 12; o par = Maria e Isabel no 07; quem ajoelha = Maria no 01; o objeto-chave = o dragão
#   do 21 / o cesto do 16) e os NOVOS [116] no fim (dragão, sinal no céu, menino que sobe, saudação, pedestais, cesto, moedas, "levanta"), cada um NO LIMITE
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/116-assuncao-maria
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 31.4 31.8 maria cortado
citado 9.5 9.8 citado
antebracoX 31.4 31.8 EM X
quadril 31.4 31.8 QUADRIL
cotoveloVira 31.5 32.0 COTOVELO
piscaChave 31.5 31.75 PISCA
fala 31.4 31.8 FALA com olhos
brilho 38.0 38.7 brilho
brilhoCorte 18.1 18.7 BRILHO salta
cabecaFora 11.0 11.4 cabeça fora
palmaVertical 31.4 31.8 PALMA VERTICAL
fatia 16.4 16.8 FATIA
maosDadas 16.4 16.8 MÃOS de
maoCabeca 16.4 16.8 na cabeça de
bracoT 31.4 31.8 BRAÇO EM T
grupoPouco 16.4 16.8 GRUPO
ceuFaixa 4.5 4.9 céu cinza
palmaBarba 31.4 31.8 PALMA de
altZero 31.4 31.8 _alt = 0
figRosto 16.4 16.8 FIGURANTE isabel
jumpCut 34.2 34.7 JUMP CUT
maoCai 30.5 31.0 ERGUIDA cai
poseSalta 30.6 31.0 POSE salta
surge 15.7 16.4 SURGE
citadoEscondido 9.5 9.8 CITADO isabel
bracoEnganchado 16.4 16.8 braços enganchados
peitoBaixo 33.0 33.4 MÃO NO PEITO de maria baixa
rostoFig 16.4 16.8 ROSTO de isabel
translucido 16.4 16.8 TRANSLÚCIDO
tinge 31.8 32.7 COR DO ROSTO de maria
tingeCorte 18.2 18.6 COR DO ROSTO de maria
maoBarba 31.4 31.8 da própria cabeça
cabeca12 16.4 16.8 CABEÇAS DESENHADAS
rostoTodos 16.4 16.8 todos os cartões
objCortado 57.5 57.9 OBJETO-CHAVE
olhar 9.8 10.4 OLHAR
sentado 6.0 6.4 SENTADO
figuraLuz 31.4 31.8 FIGURA DE LUZ
letra 31.4 31.8 TRAÇOS
maoMeio 31.6 32.2 regra 197
gotaAntes 31.4 31.8 antes da concha
darSalta 31.4 31.7 SALTA
receberSemConcha 31.4 31.9 concha
luzAntes 16.4 16.8 LUZ DIVINA fora
bebeVinho 16.4 16.8 BEBE o vinho
rubor 16.4 16.8 CORADO
caliceAlto 16.4 16.8 CÁLICE de maria acima
semJato 16.4 16.8 FONTE sem
jatoLonge 16.4 16.8 JATO não termina
jatoSemConcha 16.4 16.8 CONCHA
bebeLonge 16.4 16.8 BEBER: a mão de maria longe
bebeSeco 16.4 16.8 sem ÁGUA
gotaRosto 16.4 16.8 GOTA d'água no rosto
vendMoeda 16.4 16.8 VENDEDOR com as moedas
moedaSome 16.4 16.8 MOEDAS sumiram
semRecusa 16.4 16.8 RECUSA sem a palma
naoQueixo 16.4 16.8 QUEIXO
cestoCheio 16.4 16.8 CESTO VAZIO fora
cestoSorri 16.4 16.8 CESTO VAZIO com sorriso
ouveVira 16.4 16.8 OUVIR: maria não olha
ouveReto 16.4 16.8 OUVIR: maria sem erguer
almaSem 35.0 35.4 ALMA: o brilho
almaFrente 35.0 35.4 BRILHO DA ALMA
comeLonge 31.4 31.5 COME: o pão de maria longe
semMordida 31.5 31.9 COME: o pão de maria sem a MORDIDA
moedaDupla 16.4 16.8 MOEDAS em dois donos
gotasReta 31.4 31.8 FILA RETA
barbaPerto 16.4 16.8 contorno da própria cabeça
gola 33.0 33.4 GOLA
keysBuraco 32.45 32.7 fora da KEYS_I
gotaDisco 31.4 31.8 DISCO
bocaAntiga 16.4 16.8 contorno da própria cabeça
migalhaBoca 16.6 17.0 MIGALHAS caindo
arestaTorre 1.0 1.4 ARESTA
paoQueixo 16.4 16.8 encosta no queixo
semSolas 1.0 1.4 sem o marcador
ajoelhaBaixo 19.0 19.4 35°
ajoelhaSalta 1.0 1.5 AJOELHA de maria SALTA
sentadoFrente 19.0 19.4 SENTADO
bordaV10 16.4 16.8 (< 5%: nomeado
cabeloMao 31.4 31.8 regra 199
maoEncosta 16.4 16.8 encostando
arestaPorta 31.0 31.4 ARESTA
clamorSorri 35.0 35.4 SORRISO
clamorErgue 35.0 35.4 ERGUIDO acima
silencioFala 31.4 31.8 SILÊNCIO: maria falando
empurra 16.4 16.8 MANDA EMBORA
jesusBravo 16.4 16.8 JESUS com cara
jesusPalpebra 16.4 16.8 pálpebras caídas
pastorBravo 16.4 16.8 PASTOR com cara
feSemSorriso 31.4 31.8 FÉ: maria sem sorriso
altVisivel 16.4 16.8 ALTURA VISÍVEL de maria 24
pequenoReage 68.5 69.0 PEQUENO REAGE: maria
bronca 35.0 35.4 BRONCA
festaSemSorriso 68.6 69.0 FESTA: isabel sem sorriso
festaMaoAlta 68.6 69.0 FESTA: mão de isabel erguida acima do ombro (v 454
semGracaSorri 16.4 16.8 SEM GRAÇA: maria sorrindo
semGracaErgue 16.4 16.8 SEM GRAÇA: isabel de cabeça
arrependeTriste 35.35 35.7 ARREPENDE: maria não ergue
arrependeAntes 34.5 34.9 antes do arrependimento
cochichoEncosta 16.4 16.8 encostadas (vão 1.9%
cochichoLonge 16.4 16.8 LONGE (vão 5.3%
semMoldura 41.0 41.4 fora da MOLDURA
molduraFora 31.4 31.8 MOLDURA dourada fora
bordaMoldura 46.0 46.4 a 4.9% (53 px) da borda esquerda INTERNA da moldura (< 5%
objChaveMoldura 43.6 44.0 OBJETO-CHAVE cesto a 4.9% da borda interna da moldura (< 5%)
portaFatiada 34.5 34.9 CENÁRIO FATIADO
virilha 31.3 31.8 ABAIXO DO CINTO na frente do corpo (virilha: v 694, u 380) por 4
virilhaJuntas 31.3 31.8 JUNTAS abaixo do cinto (virilha) por 2
virilha09 21.5 22.0 ABAIXO DO CINTO na frente do corpo (virilha: v 694, u 380) por 4
pupilaAlta 31.4 31.8 PUPILAS NO ALTO do olho de maria (cima 0.31
luzCeuAntes 61.0 61.3 LUZ DIVINA fora
levantaCurto 2.4 3.1 LEVANTA de Maria: o topo da cabeça sobe 14.5% < 15%
saudaLonge 28.3 28.7 SAUDAÇÃO: as mãos de isabel e maria a 2.6%
dragaoPerto 57.5 57.9 DRAGÃO PERTO demais: 36%
dragaoEncosta 57.5 57.9 DRAGÃO ENCOSTA na mulher
dragaoAvanca 57.5 57.9 DRAGÃO AVANÇA para a mulher
dragaoVolta 60.7 60.77 DRAGÃO VOLTA
dragaoFora 61.0 61.3 DRAGÃO fora do plano 21
coroa11 54.0 54.4 COROA com 11 estrelas
coroaGrudada 54.0 54.4 COROA: estrelas GRUDADAS
coroaCabeca 54.0 54.4 COROA: estrela ENCOSTA na cabeça
luaLado 57.5 57.9 LUA fora de baixo dos pés (topo
luaAlta 57.5 57.9 LUA fora de baixo dos pés (topo -1.5%
luaSolta 53.0 53.3 LUA SOLTA dos pés
sombraCeu 50.5 50.8 SOMBRA DE CHÃO de mulher
maoCesto 45.0 45.4 MÃO de rico a
bebeDuplo 62.0 62.4 BEBÊ DUPLICADO
bebeTransl 62.2 62.5 BEBÊ translúcido
bebeSalta 61.9 62.1 BEBÊ SALTA na troca
bebePula 62.2 62.35 BEBÊ PULA entre quadros
bebeRosto 62.1 62.4 BEBÊ NA FRENTE DO ROSTO
bebeSome 62.0 62.3 BEBÊ SUMIU
pedRico 41.3 41.7 PEDESTAL do poderoso ainda alto (0.02 m)
pedPobre 42.5 42.9 PEDESTAL do humilde baixo
cestoVazio 43.5 43.9 CESTO vazio depois de "enche"
faiscaRosto 43.2 43.5 FAÍSCA a 2.9% do ROSTO de pobre
faiscaFora 43.2 43.5 FAÍSCA FORA da boca do cesto (0.3%
colunaFrente 43.2 43.5 COLUNA NA FRENTE do corpo do humilde (o miolo 0.5%
colunaAlta 43.2 43.5 COLUNA não chega à boca do cesto (o pé a 2.1%
cestoPobre 43.5 43.9 CESTO a 4.9% do contorno do humilde
cestoFade 43.5 43.7 FADE do cesto
cestoAntes 43.03 43.1 CESTO cheio antes de "enche"
paoSolto 43.6 43.9 PÃO SOLTO no 16
aparece1 43.5 43.8 OBJETO APARECE DENTRO do contorno de pobre (o centro 1.0%
colunaVao 43.1 43.5 COLUNA DE LUZ no VÃO entre pobre e rico (0.5%
cestoRico 43.5 44.0 CESTO a 7.9% do contorno do rico
cestoChao4 43.5 43.8 cesto do egoísta solto no ar
bracoL 34.5 35.0 BRAÇO EM L de maria
virilhaBarriga 34.5 35.0 MÃO direita de maria ABAIXO DO CINTO
poseW 42.6 43.0 POSE EM W de pobre
estrelaBebe 62.45 62.8 ESTRELA DA COROA NA FRENTE DO ROSTO do bebê
moedaFica 44.95 45.3 MOEDAS ainda no quadro
vaziasFechadas 44.95 45.3 MÃOS VAZIAS sem as palmas abertas
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=22.5 TB=24.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de isabel no corte 09 mae → 10' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=69.52 TB=72.07 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de maria'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$H/partes/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
