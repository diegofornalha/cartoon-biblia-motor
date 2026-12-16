# casos ?teste= que PRECISAM falhar (regra 22): sh partes/testes.sh  (rodar de qualquer lugar)
S="$(cd "$(dirname "$0")" && pwd)"
cd "$S/../../.."
# teste  início  fim  trecho-esperado (a regra que PRECISA acusar)
while read n a b e; do r=$(node $S/audit-teste.mjs historias/093-josue-jordao $n $a $b 2>&1 | grep -v Canvas2D | grep "✗" | tr '|' '\n' | grep -m1 "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
altZero 8.25 9.7 _alt = 0
cortado 8.25 9.7 t1 cortado
citado 0.05 2.7 citado
antebracoX 8.6 9.7 EM X
quadril 8.25 9.7 QUADRIL
piscaChave 20.4 20.8 PISCA
fala 12.8 13.6 FALA com olhos
brilho 41.2 42.2 brilho
ceuFaixa 40.0 40.5 céu cinza
fatia 2.8 3.2 FATIA
partidaCurta 60.6 62.7 PARTIDA de t12
saida28 64.3 64.4 SAÍRAM
grupoPequeno 62.9 63.2 GRUPO "os sacerdotes"
dirInvertida 52.45 54.75 DIREÇÃO
rostoFig 2.8 3.4 regra 189
clareado 28.0 28.6 clareado
discoDeus 40.0 40.5 DISCO
jumpCut 43.5 44.0 JUMP CUT
maoSalta 12.6 12.9 POSE salta
arcaLetra 40.0 40.5 ARCA com textura
rioNaoPara 33.1 33.6 ÁGUA NÃO PARA
muroCorre 40.0 40.5 MURO de água
aguaNoLeito 37.7 38.2 LEITO SECO
semPedras 40.0 40.5 LEITO SECO
conta12 48.5 48.8 CONTA doze
contaPedras 51.3 51.6 CONTA 12 pedras
muroBaixo 33.5 34.9 TRANSFORMADO muro
varaBaixa 40.0 40.5 VARA fora
semCarregador 40.0 40.5 VARA SEM
arcaCortada 28.0 28.5 arca cortado
peLonge 29.7 30.2 PÉ de p1
apontaTorto 18.3 18.8 APONTAR
cabecas 38.0 38.5 ROSTO de t7
peitoBaixo 79.5 80.0 MÃO NO PEITO
semMoldura 75.1 75.5 moldura
cabecaEncosta 2.8 3.2 CABEÇAS ENCOSTADAS
cabecaEmbaixo 66.2 66.6 fragmento
tinge 73.4 73.8 COR DO ROSTO
tingeCorte 54.7 55.0 COR DO ROSTO
brilhoFrente 29.0 29.4 BRILHO na FRENTE
arcaRosto 40.0 40.4 ARCA cobre
pedraCortada 66.2 66.6 PEDRA cortada
rioParado 30.0 30.5 RIO PARADO
apontaTorto 71.0 71.3 APONTAR
tendaFrente 4.6 5.0 CENÁRIO na frente do tronco
tendaQuina 4.6 5.0 CONTORNO DA TENDA
tendaCapuz 10.0 10.4 PONTA DE TENDA
L
