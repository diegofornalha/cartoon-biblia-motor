# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(node ferramentas/audit-teste.mjs historias/104-mateus13-tesouro $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 11.5 12.0 homem cortado
citado 0 0.6 citado
antebracoX 69.0 69.5 EM X
quadril 69.0 69.5 QUADRIL
cotoveloVira 7.1 7.6 COTOVELO
piscaChave 7.3 7.5 PISCA
fala 19.5 19.9 FALA com olhos
brilho 40.3 41.0 brilho
brilhoCorte 7.7 8.4 BRILHO salta
cabecaFora 69.0 69.5 cabeça fora
palmaVertical 19.5 20.0 PALMA VERTICAL
fatia 1.0 1.5 FATIA
maosDadas 4.5 5.0 MÃOS de
maoCabeca 4.5 5.0 na cabeça de
bracoT 69.0 69.5 BRAÇO EM T
grupoPouco 1.0 1.5 GRUPO
ceuFaixa 11.5 12.0 céu cinza
altZero 11.5 12.0 _alt = 0
figRosto 1.0 1.5 d1 bloqueado por jesus
jumpCut 48.5 48.7 JUMP CUT
poseSalta 50.85 51.1 POSE salta
surge 0.8 1.8 SURGE
citadoEscondido 6.5 7.0 jesus bloqueado por d1
rostoFig 4.5 5.0 ROSTO de d3
brilhoFrente 67.3 67.7 BRILHO DO PEITO
translucido 4.5 5.0 TRANSLÚCIDO
tinge 66.8 67.6 COR DO ROSTO de d1
tingeCorte 50.85 51.1 COR DO ROSTO de jesus
maoBarba 70.8 71.2 da própria cabeça
cabecas 1.0 1.4 CABEÇAS DESENHADAS
rostoTodos 16.0 16.4 todos os cartões
darSalta 16.2 16.7 SALTA
darNaoChega 18.0 18.5 não chegou
semConcha 30.2 30.7 concha
fogoPerto 44.5 44.9 FOGO perto
fogoGrande 44.5 44.9 FOGO grande
anjoOrelha 42.5 42.9 orelhas
semMoldura 17.8 18.2 PARÁBOLA sem a moldura
jesusMoldura 6.5 6.9 JESUS dentro
sentado 55.5 55.9 SENTADO
luzDivina 4.5 4.9 LUZ DIVINA
figuraLuz 55.5 55.9 FIGURA DE LUZ
discMoldura 52.5 52.9 DISCÍPULO
objForaMoldura 24.0 24.4 OBJETO DA PARÁBOLA
raiva 21.5 21.9 cara de raiva
letra 59.0 59.4 TRAÇOS
sangue 34.8 35.4 SANGUE
ruimNoCesto 37.5 37.9 PEIXE RUIM no cesto
ruimNaAreia 38.7 39.0 cai na areia
ruimFica 39.4 39.8 continua à vista
fogoGente 44.5 44.9 FOGO com gente
tesouroPequeno 8.5 8.9 OBJETO DO VERBO tesouro
perolaPequena 24.0 24.4 OBJETO DO VERBO pérola
tesouroCortado 8.5 8.9 TESOURO cortado
perolaSolta 30.75 31.0 PÉROLA solta
bolsaLonge 16.0 16.4 bolsa longe
luzAtrasada 67.3 67.7 BRILHO de d2 longe
maoMeio 56.0 56.6 regra 197
exprCorte 48.5 48.7 EXPRESSÃO de jesus salta
exprCorte2 3.28 3.45 EXPRESSÃO de d1 salta
palmaBarba 69.75 70.1 contorno da própria cabeça
coisaSalta 60.35 60.6 COISA SALTA
coisaForaMao 60.9 61.25 COISA fora da mão
tampaSemMao 13.65 13.9 longe da tampa
peitoAntigo 69.75 70.1 contorno da própria cabeça
maoSalta 14.0 14.2 SALTA
maoCortada 14.35 14.55 menos de 5% da borda (insert)
arrastoParado 36.5 36.8 ARRASTO
cestoBorda 43.6 44.0 menos de 5% da borda
pescadorBorda 36.6 36.9 a menos de 5% da borda
L
