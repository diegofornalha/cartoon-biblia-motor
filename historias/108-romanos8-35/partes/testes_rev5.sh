# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 240; exec @ARGV' node ferramentas/audit-teste.mjs historias/108-romanos8-35 $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 9.5 10.0 cortado
citado 0 0.6 citado
antebracoX 51.0 51.5 EM X
bracosX 51.0 51.5 BRAÇOS EM X
quadril 58.0 58.6 QUADRIL
piscaChave 33.6 33.8 PISCA
fala 22.0 22.5 fala(
brilho 48.4 49.0 brilho
brilhoCorte 8.8 9.4 BRILHO salta
cabecaFora 58.0 58.5 cabeça fora
fatia 2.0 2.5 FATIA
cabecas 2.0 2.5 CABEÇAS DESENHADAS
translucido 2.0 2.5 TRANSLÚCIDO
tinge 54.8 55.6 COR DO ROSTO de fiel
tingeCorte 53.3 53.8 COR DO ROSTO de fiel
jumpCut 53.3 53.7 JUMP CUT
exprCorte 53.3 53.7 EXPRESSÃO
poseSalta 53.3 53.7 ERGUIDA cai
maoBarba 40.1 40.5 própria cabeça
maoBarbaAberto 2.0 2.5 própria cabeça
maoMeio 58.0 58.7 no meio
brilhoLonge 35.0 35.5 longe dele
seguraLonge 0.3 0.8 longe de paulo
bordaObj 16.0 16.5 5% da borda
sentado 54.0 54.4 SENTADO
ajoelhadoFora 51.0 51.4 AJOELHADO fora
semSolas 21.3 21.6 sem as solas
ajoelhadoBaixo 21.3 21.6 de cima
luzFrente 51.0 51.4 LUZ NA FRENTE
pulsoAsa 50.9 51.4 alongado
pulsoLargo 50.9 51.4 mais largo
luzSome 49.1 49.5 sumiu
luzNaFrente 45.0 45.4 NA FRENTE do cartão
raiva 22.0 22.4 raiva
figuraLuz 9.5 9.9 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 18.3 18.7 apontado
vencedorJoelho 34.0 34.4 VENCEDOR não está de pé
vencedorSemErgue 34.0 34.4 rosto erguido
vencedorSemSorriso 34.0 34.4 VENCEDOR sem o sorriso
chamaVolta 41.8 42.1 chama volta
luzApaga 41.8 42.1 NÃO continua
morteGente 41.5 41.9 MORTE: gente
murinhoPerto 59.6 60.0 MURINHO desaba
pedraAr 60.1 60.5 parada no ar
chuvaRosto 13.5 13.9 sobre a cabeça
tigelaLonge 16.0 16.4 TIGELA fora
tigelaSemConcha 16.0 16.4 sem a mão em concha
penaAr 22.0 22.4 PENA solta
penaLonge 0.3 0.7 PENA fora
roloSemMao 37.8 38.2 ROLO anda
insertMetade 41.5 41.9 pela metade
insertSalta 41.4 41.7 SALTA
levantaPouco 31.2 33.3 LEVANTA
chuvaPingo 13.5 13.9 CHUVA da
poseSalta61 53.3 53.7 ERGUIDA cai
levanta14 31.2 33.3 LEVANTA
jumpCut14 53.3 53.7 JUMP CUT
fatiaLimite 2.0 2.5 FATIA
pulsoFrente 50.9 51.4 PULSO NA FRENTE
pulsoCoroa 50.9 51.4 passa do topo
luzLonge 45.0 45.4 LUZ EM VOLTA longe
insertBorda 41.0 41.4 borda (insert)
roloCortado 22.0 22.4 PERGAMINHO cortado
pedraPerto 59.9 60.3 cai perto
colunaCinza 36.0 36.4 sem cor no material
obj19Pequeno 38.6 39.0 OBJETO DO VERBO
anjoSemAsa 42.4 42.8 sem as asas
luzMesmaOrigem 41.6 42.0 mesma origem
bracoDentro 16.0 16.4 TIGELA atrás
arestaCenario 53.6 54.0 ARESTA de cenário
arestaDentro 39.6 40.0 ARESTA de cenário vertical
arestaMeioEscondida 39.6 40.0 ARESTA de cenário vertical
arestaHorizontal 53.6 54.0 ARESTA de cenário horizontal
colunaBorda 36.0 36.4 COLUNA de luz com a borda
poseSaltaBaixa 53.3 53.7 POSE salta
colunaCaramelo 36.0 36.4 COLUNA de luz com a borda MARROM/CARAMELO
colunaNeutra 36.0 36.4 COLUNA de luz com a borda CINZA
colunaDescendo 35.2 35.5 COLUNA de luz com a borda
colunaBranca 36.0 36.4 COLUNA de luz com a borda MAIS CLARA
haloAntes 34.8 35.2 HALO em fiel ANTES
L
