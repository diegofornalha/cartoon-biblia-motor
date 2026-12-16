# casos que PRECISAM falhar (sh historias/103-romanos8-28/partes/testes.sh, a partir de motor/)
cd "/Users/meu-box/Desktop/vídeos/motor"
while read n a b e; do r=$(node ferramentas/audit-teste.mjs historias/103-romanos8-28 $n $a $b 2>&1 | grep "✗" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<X
cortado 13.5 13.8 cortado
citado 0.1 0.4 citado
antebracoX 35.0 35.3 ANTEBRAÇOS
quadril 33.0 33.4 QUADRIL
cotoveloVira 33.1 33.5 COTOVELO
piscaChave 29.6 29.8 PISCA
fala 8.9 9.2 fala(
brilho 32.8 33.6 brilho
brilhoCorte 26.3 26.9 BRILHO
cabecaFora 35.0 35.3 cabeça fora
palmaVertical 9.0 9.3 PALMA
fatia 3.0 3.3 FATIA
maosDadas 24.0 24.3 mãos dadas
maoCabeca 21.0 21.3 na cabeça de
bracoT 31.6 31.9 BRAÇO EM T
ceuFaixa 3.0 3.3 céu
jumpCut 34.55 34.75 JUMP
posePula 34.55 34.75 POSE PULA
surge 3.2 3.7 SURGE
rostoCapuz 3.0 3.3 ROSTO de
peitoBaixo 47.2 47.5 MÃO NO PEITO
peitoVertical 47.2 47.5 VERTICAL
peitoConcha 47.2 47.5 CONCHA
figClareado 24.0 24.3 clareado
altZero 13.5 13.8 _alt = 0
altZeroVerbo 10.0 10.3 verbo e _alt
pequeno 3.0 3.3 pequeno
semGrupo 3.0 3.3 GRUPO
cabecaVeu 3.0 3.3 CABEÇAS DESENHADAS
tinge 34.9 35.3 COR DO ROSTO
tingeCorte 36.1 36.3 COR DO ROSTO
luzFrente 42.0 42.3 NA FRENTE
luzLonge 31.0 31.3 CONTRALUZ longe
colunaLonge 43.0 43.3 COLUNA de luz longe
meio 46.1 46.6 no meio
familia 34.55 34.75 EXPRESSÃO
degrauDentro 33.1 33.4 DENTRO do degrau
degrauNoAr 33.1 33.4 NO AR
brilhoCai 38.95 39.3 DIMINUI
brilhoSome 33.0 33.3 BRILHO ATRÁS
brilhoFrente 33.0 33.3 NA FRENTE do cartão
plantaParada 12.8 13.0 PLANTA sobe
plantaEncolhe 12.4 12.7 encolhe
chuvaRosto 14.0 14.3 GOTA (chuva)
caosCoroa 50.0 50.3 CAOS sobre
semMoldura 19.0 19.3 METÁFORA sem
molduraRua 14.0 14.3 MOLDURA fora
letra 0.5 0.8 TRAÇOS
objPlanta 10.0 10.3 OBJETO DO VERBO
sentado 46.0 46.3 SENTADO/AJOELHADO
glowLonge 46.0 46.3 longe dele
maoBarba 26.6 26.9 própria cabeça
conchaBarba 21.0 21.3 própria cabeça
bracosX 46.0 46.3 BRAÇOS EM X
keysBuraco 30.5 30.8 fora da KEYS_I
cabeloJesus 22.6 22.75 DESENHADO
X
