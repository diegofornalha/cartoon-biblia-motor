# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os de 118/108/123 REMAPEADOS para os planos da 128; os [128] no fim
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 240; exec @ARGV' node ferramentas/audit-teste.mjs historias/128-romanos12 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 17.0 17.5 cortado
citado 0 0.6 citado
antebracoX 9.6 10.0 EM X
bracosX 9.6 10.0 BRAÇOS EM X
quadril 38.0 38.6 QUADRIL
piscaChave 9.5 9.8 PISCA
fala 18.8 19.3 fala(
brilho 20.3 21.1 brilho
brilhoCorte 8.6 9.1 BRILHO salta
cabecaFora 49.0 49.5 cabeça fora
fatia 20.0 20.5 FATIA
cabecas 20.0 20.5 CABEÇAS DESENHADAS
translucido 20.0 20.5 TRANSLÚCIDO
tinge 38.4 39.2 COR DO ROSTO de paulo
tingeCorte 19.5 19.9 COR DO ROSTO de paulo
jumpCut 19.5 19.9 JUMP CUT
exprCorte 19.5 19.9 EXPRESSÃO
olhosCorte 13.3 13.7 OLHOS de fiel fechados → abertos
poseSalta 19.3 19.9 ERGUIDA cai
maoBarba 38.0 38.4 própria cabeça
maoBarbaAberto 20.0 20.5 própria cabeça
maoMeio 38.0 38.7 no meio
brilhoLonge 54.0 54.5 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 38.0 38.4 5% da borda
sentado 38.0 38.4 SENTADO
ajoelhadoFora 20.0 20.4 AJOELHADO fora
luzFrente 49.0 49.4 LUZ NA FRENTE
raiva 20.0 20.4 raiva
figuraLuz 20.0 20.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 20.0 20.4 apontado
penaAr 17.0 17.4 PENA solta
penaLonge 0.3 0.7 PENA fora
poseSalta61 19.3 19.9 ERGUIDA cai
jumpCut14 19.5 19.9 JUMP CUT
jumpCutAngulo 19.5 19.9 mesmo ângulo
jumpCutAnguloLimite 19.5 19.9 mesmo ângulo
roloCortado 38.0 38.4 PERGAMINHO cortado
arestaCenario 49.0 49.4 ARESTA de cenário
arestaDentro 20.0 20.4 ARESTA de cenário vertical
arestaMeioEscondida 20.0 20.4 ARESTA de cenário vertical
arestaHorizontal 49.0 49.4 ARESTA de cenário horizontal
poseSaltaBaixa 19.3 19.9 POSE salta
haloAntes 14.2 14.6 HALO em fiel ANTES
colunaCinza 15.4 15.8 sem cor no material
colunaNeutra 15.4 15.8 COLUNA de luz com a borda
colunaBranca 15.4 15.8 COLUNA de luz sem cor no eixo
colunaDescendo 14.4 14.9 COLUNA de luz
colunaLaranja 15.4 15.8 COLUNA de luz
pocaSem 15.5 15.9 POÇA de luz fraca/ausente
cone 15.4 15.8 LUZ PARA UMA PESSOA
coneLimite 15.4 15.8 LUZ PARA UMA PESSOA
luzFraca 15.4 15.8 LUZ DE DEUS fraca
luzFracaLimite 15.4 15.6 LUZ DE DEUS fraca no halo
lamparina 20.0 20.4 LAMPARINA
colunaTubo 15.4 15.6 MAIS CLARA
pocaFraca 15.5 15.9 POÇA de luz fraca
pocaFracaLimite 15.5 15.7 POÇA de luz fraca
k3Pena 0.3 0.7 a PENA a
k3PenaLimite 0.3 0.7 a PENA a
k3PergLimite 9.6 10.0 o PERGAMINHO a
k3PaoLimite 24.0 24.4 o PÃO a
paoSemMao 24.0 24.4 SEM APOIO: o pão
paoDoisDonos 24.0 24.4 PÃO com 2 donos
luzMenteFraca 35.6 36.0 LUZ atrás de fiel fraca
luzMenteLimite 35.6 35.8 LUZ atrás de fiel fraca
luzRuaLimite 46.5 46.7 LUZ atrás de moco fraca
luzDentroLimite 54.0 54.2 LUZ atrás de fiel fraca
maoPeito 20.0 20.4 MÃO NO PEITO de paulo
maoPeitoLimite 20.0 20.4 MÃO NO PEITO de paulo
passoFase 26.5 26.9 MESMO PASSO
passoFaseLimite 26.5 26.9 MESMO PASSO
andaContra 26.5 26.9 moco anda para o lado CONTRÁRIO
andaContraLimite 26.5 26.9 moco anda para o lado CONTRÁRIO
ofertaDuvida 14.0 14.4 OFERTA = DÚVIDA
ofertaDuvidaLimite 14.0 14.4 OFERTA = DÚVIDA
ofertaCintura 14.0 14.4 abaixo do peito
ofertaSemErguer 14.0 14.4 sem o rosto erguido
ofertaSemSorriso 14.0 14.4 sem o sorriso
duvidaOferta 31.5 31.9 DÚVIDA com o gesto da OFERTA
bracoMenor 25.0 25.6 BRAÇO em "<"
bracoMenorLimite 25.0 25.6 BRAÇO em "<"
copaCabeca 30.5 30.9 COPA de arbusto atrás da cabeça de moco
copaCabecaLimite 30.5 30.9 COPA de arbusto atrás da cabeça de moco
paradoAnda 28.55 28.8 PARADO e ainda anda
duvidaAlegre 31.5 31.9 DÚVIDA: povo2
duvidaNeutra 31.5 31.9 ninguém com o rosto de dúvida
L
