# sh historias/112-elias-brisa/partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro)
cd /Users/meu-box/Desktop/vídeos/motor
H=historias/112-elias-brisa
while read n a b e; do r=$(node ferramentas/audit-teste.mjs $H $n $a $b 2>&1 | grep -v "^ *1º:\|^ *últ:\|^objeto-chave (menor" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-150); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 15.0 15.4 elias cortado
citado 11.9 12.3 citado
antebracoX 15.0 15.4 EM X
quadril 15.0 15.4 QUADRIL
cotoveloVira 15.2 15.7 COTOVELO
piscaChave 15.2 15.4 PISCA
fala 15.0 15.4 FALA com olhos
brilho 66.0 66.7 brilho
brilhoCorte 10.6 11.3 BRILHO salta
cabecaFora 36.0 36.4 cabeça fora
palmaVertical 15.0 15.4 PALMA VERTICAL
fatia 62.0 62.4 FATIA
maosDadas 62.0 62.4 MÃOS de
maoCabeca 62.0 62.4 na cabeça de
bracoT 15.0 15.4 BRAÇO EM T
grupoPouco 63.0 63.4 GRUPO
ceuFaixa 2.0 2.4 céu cinza
palmaBarba 15.0 15.4 PALMA de
altZero 15.0 15.4 _alt = 0
figRosto 62.0 62.4 FIGURANTE d4
jumpCut 38.3 38.8 JUMP CUT
maoCai 38.0 38.6 ERGUIDA cai
poseSalta 38.3 38.7 POSE salta
surge 61.0 62.4 SURGE
citadoEscondido 11.9 12.3 CITADO elias
bracoEnganchado 62.0 62.4 braços enganchados
peitoBaixo 18.0 18.5 MÃO NO PEITO de elias baixa
rostoFig 62.0 62.4 ROSTO de d4
translucido 62.0 62.4 TRANSLÚCIDO
tinge 66.0 67.2 COR DO ROSTO de elias
tingeCorte 5.1 5.5 COR DO ROSTO de elias
maoBarba 15.0 15.4 da própria cabeça
cabeca12 62.0 62.4 CABEÇAS DESENHADAS
rostoTodos 62.0 62.4 todos os cartões
objCortado 42.0 42.4 OBJETO-CHAVE
olhar 24.7 25.1 OLHAR
sentado 2.0 2.4 SENTADO
figuraLuz 15.0 15.4 FIGURA DE LUZ
letra 15.0 15.4 TRAÇOS
maoMeio 15.4 16.0 regra 197
gotaAntes 15.0 15.4 antes da concha
darSalta 15.0 15.3 SALTA
receberSemConcha 15.0 15.5 concha
luzAntes 9.0 9.4 LUZ DIVINA fora
bebeVinho 62.0 62.4 BEBE o vinho
rubor 62.0 62.4 CORADO
caliceAlto 62.0 62.4 CÁLICE de d1 acima
semJato 62.0 62.4 FONTE sem
jatoLonge 62.0 62.4 JATO não termina
jatoSemConcha 62.0 62.4 CONCHA
bebeLonge 62.0 62.4 BEBER: a mão de d1 longe
bebeSeco 62.0 62.4 sem ÁGUA
gotaRosto 62.0 62.4 GOTA d'água no rosto
vendMoeda 62.0 62.4 VENDEDOR com as moedas
moedaSome 62.0 62.4 MOEDAS sumiram
semRecusa 62.0 62.4 RECUSA sem a palma
naoQueixo 62.0 62.4 QUEIXO
cestoCheio 62.0 62.4 CESTO VAZIO fora
cestoSorri 62.0 62.4 CESTO VAZIO com sorriso
ouveVira 60.2 60.6 OUVIR: eliseu não olha
ouveReto 60.2 60.6 OUVIR: eliseu sem erguer
almaSem 66.0 66.4 ALMA: o brilho
almaFrente 66.0 66.4 BRILHO DA ALMA
comeLonge 62.0 62.4 COME: o pão
semMordida 62.0 62.4 sem a MORDIDA
moedaDupla 62.0 62.4 MOEDAS em dois donos
gotasReta 15.0 15.4 FILA RETA
barbaPerto 62.0 62.4 contorno da própria cabeça
gola 18.0 18.5 GOLA
keysBuraco 15.5 15.9 fora da KEYS_I
gotaDisco 15.0 15.4 DISCO
bocaAntiga 62.0 62.4 contorno da própria cabeça
migalhaBoca 62.2 62.6 MIGALHAS caindo
arestaTorre 1.0 1.4 ARESTA
muroPonta 2.0 2.4 ARESTA
caoBorda 42.0 42.4 a menos de 5%
paoQueixo 62.0 62.4 encosta no queixo
filaReta 66.0 66.6 FILA RETA
semSolas 62.0 62.4 sem o marcador
ajoelhaBaixo 62.0 62.4 35°
ajoelhaSalta 62.0 62.5 AJOELHA de d1 SALTA
sentadoFrente 66.0 66.4 SENTADO
bordaV10 62.0 62.4 (< 5%: nomeado
cabeloMao 14.0 14.4 regra 199
maoEncosta 62.0 62.4 encostando
arestaPorta 51.0 51.4 ARESTA
semMoldura 42.0 42.4 MOLDURA
caoFrente 42.0 42.4 CACHORRINHO de frente
clamorSorri 15.0 15.4 SORRISO
clamorErgue 15.0 15.4 ERGUIDO acima
silencioFala 36.0 36.4 SILÊNCIO: elias falando
empurra 62.0 62.4 MANDA EMBORA
jesusBravo 62.0 62.4 JESUS com cara
feSemSorriso 15.0 15.4 FÉ: elias sem sorriso
curaSemSorriso 46.0 46.4 a filha sem sorriso
curaSemBrilho 46.0 46.4 sem o brilho
filhaAssusta 46.0 46.4 ASSUSTADORA
luzForaCura 30.4 30.8 LUZ DIVINA fora
migalhaNasce 44.2 44.6 não cai da MESA
migalhaRosto 44.2 44.6 MIGALHA no rosto
migalhaSobe 42.0 42.6 MIGALHA SOBE
migalhaCao 42.0 42.4 boca do CACHORRINHO
migalhaComer 42.0 42.4 MIGALHAS caindo
arcoCabeca 2.0 2.4 ARCO escuro
bocaCabeca 51.0 51.4 BORDA da boca
pedraPerto 32.4 32.8 PEDRA perto
pedraParada 30.6 31.2 PEDRA parada
fogoPerto 32.6 33.0 FOGO perto
fogoCabeca 32.6 33.0 CHAMA acima
tremorForte 32.4 32.8 TREMOR forte
cobreSalta 45.8 46.2 COBRIR o rosto SALTA
cobreSemManto 46.5 46.8 sem o manto
cobreMao 47.0 47.4 MANTO: a ponta
capuzSolto 47.0 47.4 PEÇA SOLTA
orelhaFora 47.0 47.4 ORELHA
altBaixoReage 4.0 5.2 REAÇÃO de elias (a expressão)
pedraNaPalavra 31.8 32.1 nenhuma pedra
pedrasFila 31.0 31.4 FILA RETA
glowSol 4.0 4.4 SOL
fundoMorto 9.0 9.4 FUNDO MORTO
bordaMoldura 56.3 56.7 MOLDURA
sacoCabeca 47.0 47.4 SACO NA CABEÇA: o pano
sacoBracos 47.0 47.6 os antebraços
capaSalta 50.2 50.5 CAPA SALTA
apoioCor 61.5 61.9 da cor do chão
pesEscondidos 61.5 61.9 escondidos atrás
altBaixoGesto 4.55 5.0 um gesto de braço
soleiraLonge 48.0 48.4 SOLEIRA
visaoSemMoldura 58.2 58.6 VISÃO sem
tingeDescobre 49.9 50.3 COR DO ROSTO de elias
luzDisco 66.0 66.4 DISCO
L
# a partida (regra 38) só existe no audit.mjs: a cópia com faixa e ?teste= (partes/audit-faixa.mjs = audit.mjs + TESTE/TA/TB)
# o jump cut entre planos (regra 78) também só existe no audit.mjs (o corte 05 → 06 com uma câmera do 06 de mesmo ângulo)
r=$(TESTE=jumpCut78 TA=8.22 TB=12.77 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'regra 78' | cut -c1-150); echo "jumpCut78 => ${r:-NÃO FALHOU}"
r=$(TESTE=partidaCurta TA=1.62 TB=3.52 node $H/partes/audit-faixa.mjs $H | tr '|' '\n' | grep -m1 'PARTIDA de elias'); echo "partidaCurta => ${r:-NÃO FALHOU}"
# dips.mjs (regra 172 / quadros escuros): um vídeo sintético com UM quadro preto no meio PRECISA acusar
S=$(mktemp -d); ffmpeg -v error -y -f lavfi -i "color=c=#c0a080:s=270x480:r=30:d=2" -vf "drawbox=enable='eq(n,30)':c=black:t=fill" -c:v libx264 -pix_fmt yuv420p $S/d.mp4
r=$(node $H/partes/dips.mjs $S/d.mp4 2>&1 | tail -1); case "$r" in *"[]"|"") echo "dipsSintetico => NÃO FALHOU";; *) echo "dipsSintetico => quadro escuro $r";; esac; rm -rf $S
