cd /Users/meu-box/Desktop/vídeos/motor
# teste  início  fim  trecho-esperado (a regra que PRECISA acusar)
while read n a b e; do r=$(node ferramentas/audit-teste.mjs historias/105-centuriao $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE\|RECUSA\|NÃO de\|LONGE\|longe" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 24.6 25.0 centuriao cortado
citado 0 0.6 citado
antebracoX 42.2 42.6 EM X
quadril 42.2 42.6 QUADRIL
cotoveloVira 27.6 28.1 COTOVELO
piscaChave 24.9 25.1 PISCA
fala 27.0 27.4 FALA com olhos
brilho 45.9 46.6 brilho
brilhoCorte 12.4 12.9 BRILHO salta
cabecaFora 42.2 42.6 cabeça fora
palmaVertical 27.5 27.9 PALMA VERTICAL
fatia 46.0 46.4 FATIA
maosDadas 46.0 46.4 MÃOS de
maoCabeca 46.0 46.4 na cabeça de
bracoT 42.2 42.6 BRAÇO EM T
grupoPouco 46.0 46.4 GRUPO
ceuFaixa 1.0 1.4 céu cinza
palmaBarba 42.2 42.6 PALMA de
altZero 24.6 25.0 _alt = 0
figRosto 46.0 46.4 FIGURANTE
jumpCut 26.3 26.6 JUMP CUT
maoCai 29.0 29.3 ERGUIDA cai
poseSalta 29.1 29.5 POSE salta
surge 44.95 45.7 SURGE
citadoEscondido 0.16 0.5 CITADO centuriao com o rosto escondido
bracoEnganchado 46.0 46.4 braços enganchados
peitoBaixo 25.3 25.7 MÃO NO PEITO de centuriao baixa
rostoFig 46.0 46.4 ROSTO de a3 clareado
translucido 46.0 46.4 TRANSLÚCIDO
tinge 64.2 65.2 COR DO ROSTO de centuriao muda
tingeCorte 26.3 26.6 COR DO ROSTO de centuriao muda
maoBarba 42.2 42.6 da própria cabeça
cabeca12 46.0 46.4 CABEÇAS DESENHADAS
rostoTodos 46.0 46.4 todos os cartões
rostoTurbante 46.0 46.4 ROSTO de a2
objCortado 4.5 4.9 OBJETO-CHAVE catre
olhar 5.4 5.8 OLHAR
olharJesus 39.8 40.2 OLHAR
fioLonge 56.3 56.7 destino fora
sentado 1.0 1.4 SENTADO
figuraLuz 54.5 54.9 FIGURA DE LUZ
letra 27.0 27.4 TRAÇOS
multidaoTroca 46.0 46.4 ELENCO da multidão
maoMeio 27.6 28.2 regra 197
keysBuraco 19.1 19.4 fora da KEYS_I
cabecaCapacete 30.0 30.4 CABEÇAS DESENHADAS de centuriao e s1
lanca 33.5 33.9 ARMA
dedo 33.5 33.9 DEDO
maoAlta 33.5 33.9 acima do ombro
raiva 33.5 33.9 raiva
capaOutro 30.0 30.4 CAPA em s1
semCapacete 24.6 25.0 sem o capacete
deitadoBaixo 7.0 7.4 DEITADO com a câmera
ferida 7.0 7.4 FERIDA
dignoCabeca 25.3 25.7 NÃO SOU DIGNO sem a cabeça VISIVELMENTE baixa
luzAntes 7.0 7.4 LUZ DIVINA fora da cura
lampMilagre 56.5 56.9 LAMPARINA
naoLevanta 57.8 58.0 LEVANTA
semSorriso 57.8 58.0 não SORRI
servoTriste 59.0 59.4 não SORRI
semBrilhoCama 57.3 57.7 brilho atrás do peito do servo sumiu
luzAtrasada 56.3 56.7 LUZ DA CURA longe
exprCorte 29.1 29.4 EXPRESSÃO de centuriao salta
exprCatre 57.95 58.2 EXPRESSÃO do servo salta
naoBaixo 23.2 23.6 NÃO de am1 fora do peito
semPalma 23.3 23.7 NÃO de am1 sem a palma
entrouCortado 21.1 21.5 ENTRADA: am1
dirInvertida 12.54 13.56 DIREÇÃO DE TELA
arestaCasa 13.6 15.5 ARESTA de casa
travesseiroVermelho 57.2 57.6 ADEREÇO VERMELHO
naoQueixo 23.2 23.6 dedos no QUEIXO
gola 25.3 25.7 na GOLA
dignoSorri 25.3 25.7 com sorriso
filaReta 56.3 56.7 FILA RETA
maoBarriga 27.6 28.2 regra 197
L
# a partida (regra 38) só existe no audit.mjs: roda a cópia com faixa e ?teste= (audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=partidaCurta TA=32.6 TB=34.5 node /private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/105/audit-faixa.mjs historias/105-centuriao | tr '|' '\n' | grep -m1 'PARTIDA de s1'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# contraprova da regra 195: o MESMO lugar sem o capacete NÃO acusa (o vão só fecha por causa do capacete)
r=$(node ferramentas/audit-teste.mjs historias/105-centuriao cabecaSemCapacete 30.0 30.4 2>&1 | tr '|' '\n' | grep -m1 'CABEÇAS DESENHADAS de centuriao e s1'); echo "cabecaSemCapacete (contraprova, tem de passar) => ${r:-passa}"
