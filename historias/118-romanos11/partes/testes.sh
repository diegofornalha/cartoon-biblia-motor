# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os de 108 mapeados para os planos da 118; os [118] no fim
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 240; exec @ARGV' node ferramentas/audit-teste.mjs historias/118-romanos11 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 14.9 15.4 cortado
citado 0 0.6 citado
antebracoX 14.9 15.4 EM X
bracosX 14.9 15.4 BRAÇOS EM X
quadril 52.0 52.6 QUADRIL
piscaChave 11.3 11.6 PISCA
fala 25.0 25.5 fala(
brilho 41.9 42.6 brilho
brilhoCorte 8.8 9.4 BRILHO salta
cabecaFora 52.0 52.5 cabeça fora
fatia 7.5 8.0 FATIA
cabecas 7.5 8.0 CABEÇAS DESENHADAS
translucido 7.5 8.0 TRANSLÚCIDO
tinge 52.2 53.0 COR DO ROSTO de moco
tingeCorte 14.2 14.6 COR DO ROSTO de povo1
jumpCut 2.5 2.9 JUMP CUT
exprCorte 4.9 5.3 EXPRESSÃO
poseSalta 4.9 5.3 ERGUIDA cai
maoBarba 39.5 39.9 própria cabeça
maoBarbaAberto 7.5 8.0 própria cabeça
maoMeio 52.0 52.7 no meio
brilhoLonge 30.5 31.0 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 45.5 45.9 5% da borda
sentado 52.0 52.4 SENTADO
ajoelhadoFora 14.9 15.3 AJOELHADO fora
luzFrente 15.0 15.4 LUZ NA FRENTE
luzSome 41.9 42.3 sumiu
luzNaFrente 41.0 41.4 NA FRENTE do cartão
raiva 25.0 25.4 raiva
figuraLuz 14.9 15.3 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 7.5 7.9 apontado
chuvaRosto 41.8 42.2 sobre a cabeça
penaAr 25.0 25.4 PENA solta
penaLonge 0.3 0.7 PENA fora
roloSemMao 45.0 45.3 ROLO anda
insertMetade 23.0 23.4 pela metade
insertSalta 23.45 23.7 SALTA
chuvaPingo 41.8 42.2 CHUVA da
poseSalta61 4.9 5.3 ERGUIDA cai
jumpCut14 2.5 2.9 JUMP CUT
fatiaLimite 7.5 8.0 FATIA
luzLonge 41.0 41.4 LUZ EM VOLTA longe
insertBorda 23.0 23.4 borda (insert)
roloCortado 25.0 25.4 PERGAMINHO cortado
obj19Pequeno 45.2 45.6 OBJETO DO VERBO
arestaCenario 52.0 52.4 ARESTA de cenário
arestaDentro 39.6 40.0 ARESTA de cenário vertical
arestaMeioEscondida 39.6 40.0 ARESTA de cenário vertical
arestaHorizontal 52.0 52.4 ARESTA de cenário horizontal
poseSaltaBaixa 4.9 5.3 POSE salta
haloAntes 36.55 36.95 HALO em povo1 ANTES
colunaCinza 37.8 38.2 sem cor no material
colunaNeutra 37.8 38.2 COLUNA de luz com a borda CINZA
colunaNeutra15 30.2 30.6 COLUNA de luz com a borda
colunaBranca 37.8 38.2 COLUNA de luz com a borda MAIS CLARA
colunaDescendo 36.85 36.9 COLUNA de luz com a borda
colunaLaranja 37.8 38.2 MARROM/CARAMELO.*linha dos ombros
pocaSem 30.3 30.7 POÇA
luzTodos 51.0 51.4 LUZ PARA TODOS: moco sem
luzTodosLimite 51.0 51.4 LUZ PARA TODOS: moco sem
luzTodosFrente 35.0 35.4 LUZ PARA TODOS: a luz de vizinha NA FRENTE
recebe 29.8 30.2 RECEBER
recebeLimite 29.85 30.0 RECEBER
cone 37.6 38.0 LUZ PARA UMA PESSOA
coneLimite 37.6 38.0 LUZ PARA UMA PESSOA
brotoCedo 16.0 16.4 BROTO verde ANTES
brotoSeco 25.0 25.4 BROTO ainda seco
brotoPequeno 23.1 23.4 TRANSFORMADO broto com
brotoPequenoLimite 23.1 23.4 TRANSFORMADO broto com
brotoParado 24.3 24.5 TRANSFORMADO broto se moveu
brotoParadoLimite 24.3 24.5 TRANSFORMADO broto se moveu
raioParede 23.1 23.4 LUZ NO OBJETO
raioLimite 23.1 23.4 LUZ NO OBJETO
raioFraco 23.1 23.4 terra sob o raio
raioContrasteLimite 23.1 23.4 terra sob o raio
L
