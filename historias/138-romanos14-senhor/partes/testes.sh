# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os de 128/133 REMAPEADOS para os planos da 138; os [138] no fim
#   (retirados por falta de cena: os da BOLSA, TIGELA, PÃO, TÁBUAS e ROCHA de 133 — nenhum desses objetos existe na 138; e os do FEIXE/OFERTA/PASSO já retirados na 133)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/138-romanos14-senhor $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 13.0 13.5 cortado
citado 0 0.6 citado
antebracoX 30.0 30.4 EM X
bracosX 30.0 30.4 BRAÇOS EM X
quadril 39.0 39.6 QUADRIL
piscaChave 30.5 30.8 PISCA
fala 13.0 13.5 fala(
brilho 30.3 31.1 brilho
brilhoCorte 20.3 20.8 BRILHO salta
cabecaFora 44.9 45.3 cabeça fora
fatia 30.0 30.5 FATIA
cabecas 30.0 30.5 CABEÇAS DESENHADAS
translucido 30.0 30.5 TRANSLÚCIDO
tinge 39.4 40.2 COR DO ROSTO de paulo
tingeCorte 18.1 18.6 COR DO ROSTO de povo1
jumpCut 18.1 18.6 JUMP CUT
exprCorte 18.1 18.6 EXPRESSÃO
olhosCorte 18.1 18.6 OLHOS de povo1 fechados → abertos
olhoCorte 18.1 18.6 OLHO DESENHADO de povo1
poseSalta 17.9 18.6 ERGUIDA cai
maoBarba 39.0 39.4 própria cabeça
maoBarbaAberto 30.0 30.5 própria cabeça
maoMeio 39.0 39.7 no meio
brilhoLonge 44.9 45.3 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 39.0 39.4 5% da borda
sentado 39.0 39.4 SENTADO
ajoelhadoFora 30.0 30.4 AJOELHADO fora
luzFrente 44.9 45.3 LUZ NA FRENTE
raiva 30.0 30.4 raiva
figuraLuz 30.0 30.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 30.0 30.4 apontado
penaAr 39.0 39.4 PENA solta
penaLonge 0.3 0.7 PENA fora
poseSalta61 17.9 18.6 ERGUIDA cai
jumpCut14 18.1 18.6 JUMP CUT
jumpCutAngulo 18.1 18.6 mesmo ângulo
jumpCutAnguloLimite 18.1 18.6 mesmo ângulo
roloCortado 39.0 39.4 PERGAMINHO cortado
arestaCenario 44.9 45.3 ARESTA de cenário
arestaDentro 30.0 30.4 ARESTA de cenário vertical
arestaMeioEscondida 30.0 30.4 ARESTA de cenário vertical
arestaHorizontal 44.9 45.3 ARESTA de cenário horizontal
poseSaltaBaixa 17.9 18.6 POSE salta
lamparina 30.0 30.4 LAMPARINA
k3Pena 0.3 0.7 a PENA a
k3PenaLimite 0.3 0.7 a PENA a
k3PergLimite 7.6 8.0 o PERGAMINHO a
luzMenteFraca 40.8 41.0 LUZ atrás de paulo fraca
luzMenteLimite 40.8 41.0 LUZ atrás de paulo fraca
luzRuaLimite 24.8 25.0 LUZ atrás de crianca fraca
luzDentroLimite 44.9 45.1 LUZ atrás de paulo fraca
luzJesusLimite 35.2 35.4 LUZ atrás de jesus fraca
maoPeito 30.0 30.4 MÃO NO PEITO de paulo
maoPeitoLimite 30.0 30.4 MÃO NO PEITO de paulo
duvidaOferta 27.1 27.5 DÚVIDA com o gesto da OFERTA
duvidaAlegre 27.1 27.5 DÚVIDA: sozinho
duvidaNeutra 27.1 27.5 ninguém com o rosto de dúvida
bracoMenor 11.3 11.7 BRAÇO em "<"
bracoMenorLimite 11.3 11.7 BRAÇO em "<"
copaCabeca 17.0 17.4 COPA de arbusto atrás da cabeça de povo1
copaCabecaLimite 17.0 17.4 COPA de arbusto atrás da cabeça de povo1
maoSalta 39.3 39.7 SALTA
maoSaltaLimite 39.3 39.7 SALTA
bracosW 30.0 30.4 BRAÇOS EM W
bracosWLimite 30.0 30.4 BRAÇOS EM W
punhosW 25.5 25.9 PUNHOS ALTOS EM W
punhosWLimite 25.45 25.7 PUNHOS ALTOS EM W
punhosJuntos 25.5 25.9 PUNHOS JUNTOS
punhosJuntosLimite 25.5 25.9 PUNHOS JUNTOS
darOmbros 25.5 25.9 palma para cima no QUADRIL
darOmbrosLimite 25.5 25.9 palma para cima no QUADRIL
darOmbros2Limite 25.5 25.9 DUAS palmas
contraplano 28.7 29.1 CONTRAPLANO: paulo
contraplanoLimite 28.7 29.1 CONTRAPLANO: paulo
contraplanoAnciao 28.7 29.1 CONTRAPLANO: sozinho
ombro10 18.0 18.4 MÃO NO OMBRO
maosDadas 16.7 17.2 de mãos dadas
prateleira 1.0 1.4 CENÁRIO FATIADO
nichoLimite 30.0 30.3 CENÁRIO FATIADO: o nicho
vasoAntes 44.9 45.3 CENÁRIO FATIADO: o vaso
vasoLimite 44.9 45.2 CENÁRIO FATIADO: o vaso
tinteiroLimite 44.9 45.2 CENÁRIO FATIADO: o tinteiro
pergaminhoLimite 44.9 45.2 CENÁRIO FATIADO: o pergaminho
glowChao 36.6 36.9 GLOW CORTADO NO CHÃO
glowChao 44.6 44.9 GLOW CORTADO NO CHÃO
glowChaoLimite 36.6 36.9 GLOW CORTADO NO CHÃO: degrau de 8
glowChaoLimite 44.6 44.9 GLOW CORTADO NO CHÃO: degrau de 8
ceuVermelho 17.0 17.3 CÉU do pôr do sol não é dourado
ceuCinza 19.0 19.3 CÉU do pôr do sol não é dourado
ceuLimite 15.0 15.3 lum 109
aParte 5.0 5.4 SOZINHO não lê à parte
aParteLimite 5.0 5.4 SOZINHO não lê à parte
criancaEscala 15.0 15.3 CRIANÇA com escala 0.8000
criancaEscalaLimite 19.0 19.3 CRIANÇA com escala 0.7251
anciaoDorme 17.0 17.3 ANCIÃO povo1 de OLHOS FECHADOS
anciaoPiscaLimite 19.0 19.2 piscando
L
