# sh historias/126-martirio-joao/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
#   [126] os herdados de 125/120/116/115 mapeados para os planos desta história (o close = Herodes no 26; o par = a jovem e Herodes no 17; o outro close = d1 no 36;
#   João de perto no 01; o objeto-chave = a corrente vazia do 31) e os NOVOS [126] no fim (nada de arma/prato, a elipse, a corrente, a dança recatada, Herodias fria,
#   a tristeza, o "protege", o túmulo fechado, a luz da janela, as quinas internas), cada um NO LIMITE
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/126-martirio-joao
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
keysBuraco 12 12.7 KEYS_I
cortado 48.4 48.8 herodes cortado
citado 10.3 10.7 citado
antebracoX 48.4 48.8 EM X
quadril 48.4 48.8 QUADRIL
cotoveloVira 48.5 49 COTOVELO
piscaChave 48.5 48.75 PISCA
fala 48.4 48.8 FALA com olhos
brilho 70 70.7 brilho
brilhoCorte 47.5 48.1 BRILHO salta
cabecaFora 0.5 0.9 cabeça fora
palmaVertical 48.4 48.8 PALMA VERTICAL
fatia 32.4 32.8 FATIA
maosDadas 32.4 32.8 MÃOS de
maoCabeca 32.4 32.8 na cabeça de
bracoT 48.4 48.8 BRAÇO EM T
grupoPouco 32.4 32.8 GRUPO
ceuFaixa 2 2.4 céu cinza
palmaBarba 48.4 48.8 PALMA de
altZero 48.4 48.8 _alt = 0
figRosto 32.4 32.8 FIGURANTE herodes
jumpCut 11.6 12 JUMP CUT
maoCai 33 33.7 ERGUIDA cai
poseSalta 33.3 33.7 POSE salta
surge 31.7 32.2 SURGE
citadoEscondido 10.3 10.7 CITADO herodes
bracoEnganchado 32.4 32.8 braços enganchados
peitoBaixo 34.15 34.45 MÃO NO PEITO de herodes baixa
rostoFig 32.4 32.8 ROSTO de jovem
translucido 32.4 32.8 TRANSLÚCIDO
tinge 48.5 49.4 COR DO ROSTO de herodes
tingeCorte 33.3 33.7 COR DO ROSTO de herodes
maoBarba 48.4 48.8 da própria cabeça
cabeca12 32.4 32.8 CABEÇAS DESENHADAS
rostoTodos 32.4 32.8 todos os cartões
objCortado 58 58.4 OBJETO-CHAVE
olhar 4.45 4.85 OLHAR
sentado 32.4 32.8 SENTADO
figuraLuz 48.4 48.8 FIGURA DE LUZ
letra 48.4 48.8 TRAÇOS
maoMeio 48.6 49.2 regra 197
gotaAntes 48.4 48.8 antes da concha
darSalta 48.4 48.7 SALTA
receberSemConcha 48.4 48.9 concha
luzAntes 32.4 32.8 LUZ DIVINA à vista
bebeVinho 32.4 32.8 BEBE o vinho
rubor 32.4 32.8 CORADO
caliceAlto 32.4 32.8 CÁLICE de jovem acima
semJato 32.4 32.8 FONTE sem
jatoLonge 32.4 32.8 JATO não termina
jatoSemConcha 32.4 32.8 CONCHA
bebeLonge 32.4 32.8 BEBER: a mão de jovem longe
bebeSeco 32.4 32.8 sem ÁGUA
gotaRosto 32.4 32.8 GOTA d'água no rosto
vendMoeda 32.4 32.8 VENDEDOR com as moedas
moedaSome 32.4 32.8 MOEDAS sumiram
semRecusa 32.4 32.8 RECUSA sem a palma
naoQueixo 32.4 32.8 QUEIXO
cestoCheio 32.4 32.8 CESTO VAZIO fora
cestoSorri 32.4 32.8 CESTO VAZIO com sorriso
ouveVira 32.4 32.8 OUVIR: jovem não olha
ouveReto 32.4 32.8 OUVIR: jovem sem erguer
almaSem 70 70.4 ALMA: o brilho
almaFrente 70 70.4 BRILHO DA ALMA
comeLonge 48.4 48.5 COME: o pão de herodes longe
semMordida 48.5 48.9 COME: o pão de herodes sem a MORDIDA
gotasReta 48.4 48.8 FILA RETA
barbaPerto 32.4 32.8 contorno da própria cabeça
gola 34.15 34.45 GOLA
gotaDisco 48.4 48.8 DISCO
bocaAntiga 32.4 32.8 contorno da própria cabeça
migalhaBoca 32.5 32.9 MIGALHAS caindo
arestaTorre 0.5 0.9 ARESTA
paoQueixo 32.4 32.8 encosta no queixo
semSolas 0.5 0.9 sem o marcador
ajoelhaBaixo 48.4 48.8 35°
ajoelhaSalta 1 1.29 AJOELHA de joao SALTA
sentadoFrente 48.4 48.8 SENTADO
bordaV10 32.4 32.8 (< 5%: nomeado
cabeloMao 70 70.4 da própria cabeça/barba
maoEncosta 32.4 32.8 encostando
arestaPorta 70 70.4 ARESTA
clamorSorri 70 70.4 SORRISO
clamorErgue 70 70.4 ERGUIDO acima
silencioFala 48.4 48.8 SILÊNCIO: herodes falando
empurra 32.4 32.8 MANDA EMBORA
feSemSorriso 48.4 48.8 FÉ: herodes sem sorriso
altVisivel 32.4 32.8 ALTURA VISÍVEL de jovem 24
pequenoReage 32.3 32.8 PEQUENO REAGE: herodes
bronca 70 70.4 BRONCA
festaSemSorriso 32.5 32.9 FESTA: herodes sem sorriso
festaMaoAlta 32.5 32.9 FESTA: mão de herodes erguida acima do ombro (v 454
semGracaSorri 32.4 32.8 SEM GRAÇA: jovem sorrindo
semGracaErgue 32.4 32.8 SEM GRAÇA: herodes de cabeça
arrependeTriste 70.35 70.7 ARREPENDE: d1 não ergue
arrependeAntes 69.7 69.95 antes do arrependimento
cochichoEncosta 32.4 32.8 encostadas (vão 1.9%
cochichoLonge 32.4 32.8 LONGE (vão 5.3%
molduraFora 48.4 48.8 MOLDURA dourada fora
portaFatiada 64 64.4 CENÁRIO FATIADO
virilha 48.4 48.8 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
virilhaJuntas 48.4 48.8 JUNTAS abaixo do cinto (virilha) por 2
virilha02 32.3 32.7 ABAIXO DO CINTO na frente do corpo (virilha: v 616, u 404) por 4
pupilaAlta 48.4 48.8 PUPILAS NO ALTO do olho de herodes (cima 0.31
luzCeuAntes 48.4 48.8 LUZ DIVINA à vista
bordaMoldura 23.5 23.9 INTERNA da moldura (< 5%
objChaveMoldura 58 58.4 OBJETO-CHAVE corrente vazia a 4.9% da borda interna da moldura (< 5%)
espada 55.5 55.9 ADEREÇO PROIBIDO: s1 com 'espada'
pratoJovem 59.4 59.8 ADEREÇO PROIBIDO: jovem com 'prato'
joaoDepois 56.5 56.6 ELIPSE quebrada
correnteOmbro 10.3 10.7 CORRENTE acima da linha dos ombros
correnteSolta 10.3 10.7 CORRENTE solta: a argola a 2.6%
dancaMaoAlta 28.6 29.0 DANÇA: a mão de jovem acima do ombro (v 454
dancaLean 28.6 29.0 DANÇA: jovem inclinada 4.1°
friaSorri 41.0 41.4 FRIA: herodias sorrindo
tristeSorri 50.9 51.3 TRISTE: herodes sem o rosto triste
tristeErgue 50.9 51.3 queixo 0.19 < 0,2
protegeSemPalma 20.2 20.45 PROTEGE: herodes sem o braço estendido para o soldado (u 419
protegeConcha 20.2 20.45 PROTEGE: herodes sem a palma vertical do "pare"
protegeCurto 20.0 20.3 PROTEGE: o "pare" de herodes dura só 0.49 s
protegeAnda 20.2 20.45 PROTEGE: o soldado continua andando
tumuloAberto 64.0 64.4 TÚMULO ABERTO: a pedra fora do lugar (2 cm)
tumuloSemFlores 64.0 64.4 TÚMULO sem as flores
arestaInterna 56.8 57.2 ARESTA de interior sobre a cabeça de s1
pratoCenario 59.4 59.8 PRATO/TRAVESSA NO CENÁRIO: peça da mesa à vista
friaTriste 41.0 41.4 FRIA: herodias com rosto de VÍTIMA triste ('sad'
fatiaJanela 56.8 57.2 CENÁRIO FATIADO pela borda: janela do corredor
fatiaJanelaCela 10.3 10.7 CENÁRIO FATIADO pela borda: janela da cela
maoBarba29 12.6 13.0 MÃO/BARBA: a mão esquerda DESENHADA de joao (pontas dos dedos) a 2.9%
friaCalmo 60.6 61.0 FRIA: boca de herodias CURVA PARA CIMA no desenho
mesaTira 16.3 16.7 CENÁRIO FATIADO pela borda: mesa entra pela borda direita só 14.9%
L
# a partida (regra 38) e o jump cut entre planos (regra 78) só existem no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
r=$(TESTE=jumpCut78 TA=37.6 TB=39.0 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'JUMP CUT de jovem no corte 20' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=36.9 TB=38.3 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de jovem' | cut -c1-150); echo "partidaCurta => ${r:-NÃO FALHOU}"
# [126] a LUZ DA JANELA compara com o quadro SEM os brilhos, que só o audit.mjs desenha: também pela cópia com faixa
r=$(TESTE=luzFraca TA=58.0 TB=58.4 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'LUZ DA JANELA com CONTRASTE 39 < 40' | cut -c1-150); echo "luzFraca => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=/private/tmp/claude-503/-Users-meu-box-Desktop/fd255812-7b1b-4d83-8bd8-5a09a724292d/scratchpad/v127/tmp_dips; mkdir -p $S; ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
