# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os de 128 REMAPEADOS para os planos da 133; os [133] no fim
#   (retirados por falta de cena: os do FEIXE de 108/118/123 — haloAntes, coluna*, poca*, cone*, luzFraca* —, os da OFERTA (oferta*) e os do PASSO (passoFase*, andaContra*, paradoAnda))
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/133-romanos13-amor $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 27.5 28.0 cortado
citado 0 0.6 citado
antebracoX 20.0 20.4 EM X
bracosX 20.0 20.4 BRAÇOS EM X
quadril 32.0 32.6 QUADRIL
piscaChave 20.7 21.0 PISCA
fala 27.5 28.0 fala(
brilho 20.3 21.1 brilho
brilhoCorte 10.5 11.0 BRILHO salta
cabecaFora 37.0 37.5 cabeça fora
fatia 20.0 20.5 FATIA
cabecas 20.0 20.5 CABEÇAS DESENHADAS
translucido 20.0 20.5 TRANSLÚCIDO
tinge 32.4 33.2 COR DO ROSTO de paulo
tingeCorte 15.6 16.1 COR DO ROSTO de povo1
jumpCut 15.6 16.1 JUMP CUT
exprCorte 15.6 16.1 EXPRESSÃO
olhosCorte 15.6 16.1 OLHOS de povo1 fechados → abertos
olhoCorte 15.6 16.1 OLHO DESENHADO de povo1
poseSalta 15.4 16.1 ERGUIDA cai
maoBarba 32.0 32.4 própria cabeça
maoBarbaAberto 20.0 20.5 própria cabeça
maoMeio 32.0 32.7 no meio
brilhoLonge 37.0 37.5 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 32.0 32.4 5% da borda
sentado 32.0 32.4 SENTADO
ajoelhadoFora 20.0 20.4 AJOELHADO fora
luzFrente 37.0 37.4 LUZ NA FRENTE
raiva 20.0 20.4 raiva
figuraLuz 20.0 20.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 20.0 20.4 apontado
penaAr 32.0 32.4 PENA solta
penaLonge 0.3 0.7 PENA fora
poseSalta61 15.4 16.1 ERGUIDA cai
jumpCut14 15.6 16.1 JUMP CUT
jumpCutAngulo 15.6 16.1 mesmo ângulo
jumpCutAnguloLimite 15.6 16.1 mesmo ângulo
roloCortado 32.0 32.4 PERGAMINHO cortado
arestaCenario 37.0 37.4 ARESTA de cenário
arestaDentro 20.0 20.4 ARESTA de cenário vertical
arestaMeioEscondida 20.0 20.4 ARESTA de cenário vertical
arestaHorizontal 37.0 37.4 ARESTA de cenário horizontal
poseSaltaBaixa 15.4 16.1 POSE salta
lamparina 20.0 20.4 LAMPARINA
k3Pena 0.3 0.7 a PENA a
k3PenaLimite 0.3 0.7 a PENA a
k3PergLimite 10.8 11.2 o PERGAMINHO a
k3PaoLimite 9.6 10.0 o PÃO a
paoSemMao 9.6 10.0 SEM APOIO: o pão
paoDoisDonos 9.6 10.0 PÃO com 2 donos
luzMenteFraca 34.5 34.7 LUZ atrás de paulo fraca
luzMenteLimite 34.5 34.7 LUZ atrás de paulo fraca
luzRuaLimite 35.3 35.5 LUZ atrás de moco fraca
luzDentroLimite 37.0 37.2 LUZ atrás de paulo fraca
maoPeito 20.0 20.4 MÃO NO PEITO de paulo
maoPeitoLimite 20.0 20.4 MÃO NO PEITO de paulo
duvidaOferta 17.5 17.9 DÚVIDA com o gesto da OFERTA
duvidaAlegre 17.5 17.9 DÚVIDA: povo1
duvidaNeutra 17.5 17.9 ninguém com o rosto de dúvida
bracoMenor 10.3 10.7 BRAÇO em "<"
bracoMenorLimite 10.3 10.7 BRAÇO em "<"
copaCabeca 16.2 16.6 COPA de arbusto atrás da cabeça de povo1
copaCabecaLimite 16.2 16.6 COPA de arbusto atrás da cabeça de povo1
maoSalta 32.4 32.8 SALTA
maoSaltaLimite 32.4 32.8 SALTA
bracosW 20.0 20.4 BRAÇOS EM W
bracosWLimite 20.0 20.4 BRAÇOS EM W
punhosW 16.0 16.4 PUNHOS ALTOS EM W
punhosWLimite 16.1 16.4 PUNHOS ALTOS EM W
punhosJuntos 16.0 16.4 PUNHOS JUNTOS
punhosJuntosLimite 16.0 16.4 PUNHOS JUNTOS
darOmbros 16.0 16.4 palma para cima no QUADRIL
darOmbrosLimite 16.0 16.4 palma para cima no QUADRIL
darOmbros2Limite 16.0 16.4 DUAS palmas
contraplano 19.3 19.7 CONTRAPLANO: paulo
contraplanoLimite 19.3 19.7 CONTRAPLANO: paulo
contraplanoAnciao 19.3 19.7 CONTRAPLANO: povo1
k4Bolsa 8.0 8.4 a BOLSA a
k4Tigela 30.0 30.4 a TIGELA a
k4Tabuas 15.2 15.6 as TÁBUAS a
k4Rocha 15.2 15.6 a ROCHA das tábuas a
bolsaSemMao 8.0 8.4 SEM APOIO: a bolsa
bolsaDoisDonos 8.0 8.4 BOLSA com 2 donos
tigelaSemAgua 30.0 30.4 sem a água
tigelaLonge 29.8 30.2 TIGELA fora da mão
tabuasTextura 15.2 15.6 TÁBUAS com textura
tabuasSemApoio 15.2 15.6 TÁBUAS SEM APOIO
tabuasSemApoioLimite 15.2 15.6 TÁBUAS SEM APOIO
tabuasLonge 15.2 15.6 TÁBUAS SEM APOIO: as costas
rochaAtravessa 15.2 15.6 ROCHA ATRAVESSA
tabuasPequenas 15.0 15.4 TÁBUAS pequenas
tabuasPequenasLimite 15.0 15.4 TÁBUAS pequenas
luzTabuasFraca 15.2 15.6 LUZ das TÁBUAS fraca
luzTabuasLimite 15.2 15.6 LUZ das TÁBUAS fraca
ombro10 25.0 25.4 MÃO NO OMBRO
maosDadas 23.5 24.0 de mãos dadas
bolsaPequena 8.0 8.4 BOLSA pequena
bolsaPequenaLimite 8.0 8.4 BOLSA pequena
moedaPequena 8.0 8.4 MOEDA pequena
moedaPequenaLimite 8.0 8.4 MOEDA pequena
prateleira 11.0 11.4 CENÁRIO FATIADO
nichoLimite 20.0 20.3 CENÁRIO FATIADO: o nicho
luzFrenteRocha 15.1 15.4 ROCHA LAVADA
luzFrenteRocha 16.5 16.8 ROCHA LAVADA
rochaTintaLimite 16.5 16.8 ROCHA LAVADA: o contorno dela a lum 41
contrasteLimite 15.1 15.4 TÁBUAS SEM CONTRASTE com a rocha: 39
contrasteLimite 16.5 16.8 TÁBUAS SEM CONTRASTE com a rocha: 39
vasoAntes 37.0 37.3 CENÁRIO FATIADO: o vaso
vasoLimite 37.0 37.3 CENÁRIO FATIADO: o vaso
tinteiroLimite 37.0 37.3 CENÁRIO FATIADO: o tinteiro
pergaminhoLimite 37.0 37.3 CENÁRIO FATIADO: o pergaminho
glowChao 15.1 15.4 GLOW CORTADO NO CHÃO
glowChao 16.5 16.8 GLOW CORTADO NO CHÃO
glowChaoLimite 15.1 15.4 GLOW CORTADO NO CHÃO: degrau de 8
glowChaoLimite 16.5 16.8 GLOW CORTADO NO CHÃO: degrau de 8
L
