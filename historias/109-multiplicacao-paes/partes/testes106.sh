cd /Users/meu-box/Desktop/vídeos/motor
S=/Users/meu-box/Desktop/vídeos/motor/historias/106-jovem-rico/partes
while read n a b e; do r=$(node ferramentas/audit-teste.mjs historias/106-jovem-rico $n $a $b 2>&1 | grep "✗\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 35.0 35.5 jesus cortado
citado 13.7 14.3 citado
antebracoX 51.0 51.5 EM X
quadril 51.0 51.5 QUADRIL
piscaChave 36.2 36.6 PISCA
fala 51.0 51.5 FALA com olhos
brilho 51.6 52.6 rilho
brilhoCorte 56.9 57.6 BRILHO salta
cabecaFora 51.0 51.5 cabeça
palmaVertical 51.0 51.5 PALMA VERTICAL
bracoT 51.0 51.5 BRAÇO EM T
grupoPouco 49.0 49.5 GRUPO
ceuFaixa 49.0 49.5 céu cinza
altZero 35.0 35.5 _alt = 0
jumpCut 50.6 50.8 JUMP CUT
poseSalta 50.6 50.9 POSE salta
exprCorte 50.6 50.8 EXPRESSÃO
surge 49.2 49.8 SURGE
translucido 49.0 49.5 TRANSLÚCIDO
tinge 51.9 52.8 COR DO ROSTO de jesus
tingeCorte 50.6 50.8 COR DO ROSTO de jesus
cabecaDesenho 49.0 49.5 CABEÇAS DESENHADAS
rostoTodos 58.0 58.5 ROSTO de
cotoveloVira 36.5 37.0 COTOVELO
olharSem 33.2 34.8 OLHAR
dirInvertida 46.4 47.9 DIREÇÃO
semGrupo 49.0 49.7 palavra de grupo
meio 51.0 51.6 regra 197
keysBuraco 29.8 30.3 fora da KEYS_I
ajoBaixo 10.3 10.8 AJOELHADO com a câmera
semSolas 10.3 10.8 marcador
sentado 29.3 29.7 SENTADO
carta 29.3 29.7 carta
semBolsa 29.3 29.7 bolsa de moedas
colarOutro 51.0 51.5 COLAR em jesus
luzCedo 62.0 62.5 LUZ DIVINA fora
luzLonge 65.6 66.2 COLUNA de luz longe
saiSorri 44.0 44.5 SAÍDA
saiCabeca 44.0 44.5 SAÍDA
cameloBorda 54.5 55.0 CAMELO cortado
agulhaPequena 54.5 55.0 AGULHA pequena
semMoldura 54.5 55.0 sem a moldura
jesusBravo 35.0 35.5 raiva
travaRi 58.2 58.7 sorri quando
moedaPequena 4.0 4.3 OBJETO DO VERBO
maoBarba 16.3 16.8 contorno da própria cabeça
peitoColar 30.0 30.5 contorno da própria cabeça
espX 58.6 59.0 BRAÇOS EM X
maoEncosta 66.3 66.7 do contorno de d1
bordaD2 66.0 66.5 borda esquerda
L
for n in partidaCurta partidaCam; do r=$(node $S/audit-teste2.mjs historias/106-jovem-rico $n 43.70 46.38 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 "PARTIDA" | cut -c1-150); echo "$n (audit.mjs) => ${r:-NÃO FALHOU}"; done
