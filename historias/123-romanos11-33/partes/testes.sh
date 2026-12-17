# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os de 118/108 mapeados para os planos da 123; os [123] no fim
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 240; exec @ARGV' node ferramentas/audit-teste.mjs historias/123-romanos11-33 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 23.0 23.5 cortado
citado 0 0.6 citado
antebracoX 9.6 10.0 EM X
bracosX 9.6 10.0 BRAÇOS EM X
quadril 33.0 33.6 QUADRIL
piscaChave 9.5 9.8 PISCA
fala 18.8 19.3 fala(
brilho 12.8 13.6 brilho
brilhoCorte 7.6 8.1 BRILHO salta
cabecaFora 41.0 41.5 cabeça fora
fatia 18.0 18.5 FATIA
cabecas 18.0 18.5 CABEÇAS DESENHADAS
translucido 18.0 18.5 TRANSLÚCIDO
tinge 42.4 43.2 COR DO ROSTO de paulo
tingeCorte 24.7 25.1 COR DO ROSTO de paulo
jumpCut 24.7 25.1 JUMP CUT
exprCorte 24.7 25.1 EXPRESSÃO
poseSalta 24.7 25.1 ERGUIDA cai
maoBarba 33.5 33.9 própria cabeça
maoBarbaAberto 18.0 18.5 própria cabeça
maoMeio 33.0 33.7 no meio
brilhoLonge 41.0 41.5 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 31.5 31.9 5% da borda
sentado 33.0 33.4 SENTADO
ajoelhadoFora 18.0 18.4 AJOELHADO fora
luzFrente 41.0 41.4 LUZ NA FRENTE
raiva 23.5 23.9 raiva
figuraLuz 18.0 18.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 18.0 18.4 apontado
penaAr 29.0 29.4 PENA solta
penaLonge 0.3 0.7 PENA fora
roloSemMao 30.8 31.0 ROLO anda
poseSalta61 24.5 25.1 ERGUIDA cai
jumpCut14 24.7 25.1 JUMP CUT
roloCortado 33.0 33.4 PERGAMINHO cortado
obj19Pequeno 31.0 31.4 OBJETO DO VERBO
arestaCenario 41.0 41.4 ARESTA de cenário
arestaDentro 23.5 23.9 ARESTA de cenário vertical
arestaMeioEscondida 23.5 23.9 ARESTA de cenário vertical
arestaHorizontal 41.0 41.4 ARESTA de cenário horizontal
poseSaltaBaixa 24.5 25.1 POSE salta
haloAntes 40.0 40.4 HALO em paulo ANTES
colunaCinza 41.0 41.4 sem cor no material
colunaNeutra 41.0 41.4 COLUNA de luz com a borda
colunaBranca 41.0 41.4 COLUNA de luz sem cor no eixo
colunaDescendo 39.9 40.4 COLUNA de luz
colunaLaranja 41.0 41.4 COLUNA de luz
pocaSem 41.2 41.6 POÇA de luz fraca/ausente
cone 41.0 41.4 LUZ PARA UMA PESSOA
coneLimite 41.0 41.4 LUZ PARA UMA PESSOA
brotoSeco 29.0 29.4 BROTO ainda seco
luzFraca 41.0 41.4 LUZ DE DEUS fraca
luzFracaLimite 41.0 41.2 LUZ DE DEUS fraca no halo
lamparina 18.0 18.4 LAMPARINA
colunaTubo 41.0 41.2 MAIS CLARA
pocaFraca 41.2 41.6 POÇA de luz fraca
pocaFracaLimite 41.2 41.4 POÇA de luz fraca
L
