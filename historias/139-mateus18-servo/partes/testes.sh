# sh partes/testes.sh : cada caso de testeQuebra() PRECISA acusar (o nome, o trecho esperado e a 1ª linha de erro). Os herdados de 128/133/137 REMAPEADOS para os planos da 139
#   (o servo sozinho no 07; o corte com a MESMA pessoa dos dois lados: 20 → 21, o rei, 52,45 s; a luz do fim no 23; o rolo no 12); os [139] no fim (cada regra nova com o
#   caso no LIMITE). Retirados por falta de cena: o FEIXE de 108/118/123, a OFERTA, o PASSO e a DÚVIDA de 128; de 133 o pão, a bolsa, a tigela, as tábuas e o contraplano;
#   de 137 a TRANCA, a luz da CASA, o AFASTAR, o COCHICHO, a PORTA com tranca, o NICHO e os adereços da escrivaninha, a MÃO NO OMBRO, a PENA e o SEGURA (nenhum na 139)
#   e a P4 (pele do homem/caluniador de 137: substituída pela P5 do servo)
cd /Users/meu-box/Desktop/vídeos/motor
while read n a b e; do r=$(perl -e 'alarm 300; exec @ARGV' node ferramentas/audit-teste.mjs historias/139-mateus18-servo $n $a $b 2>&1 | grep "✗\|PARTIDA\|OBJETO-CHAVE" | tr '|' '\n' | grep -m1 -- "$e" | cut -c1-170); echo "$n => ${r:-NÃO FALHOU}"; done <<L
cortado 18.0 18.4 cortado
citado 0 0.6 citado
antebracoX 18.0 18.4 EM X
bracosX 18.0 18.4 BRAÇOS EM X
quadril 18.0 18.6 QUADRIL
piscaChave 0.1 0.3 PISCA
fala 18.0 18.4 fala(
brilho 17.8 18.6 brilho
brilhoCorte 15.4 15.9 BRILHO salta
cabecaFora 18.0 18.4 cabeça fora
fatia 18.0 18.5 FATIA
cabecas 18.0 18.5 CABEÇAS DESENHADAS
translucido 18.0 18.5 TRANSLÚCIDO
tinge 34.8 35.4 COR DO ROSTO de servo
tingeCorte 52.2 52.6 COR DO ROSTO de rei
jumpCut 52.2 52.6 JUMP CUT
exprCorte 52.2 52.6 EXPRESSÃO
olhosCorte 52.2 52.6 OLHOS de rei
olhoCorte 52.2 52.6 OLHO DESENHADO de rei
poseSalta 52.0 52.6 ERGUIDA cai
maoBarba 18.0 18.4 própria cabeça
maoBarbaAberto 18.0 18.5 de servo a 3.0% do contorno
maoMeio 18.0 18.7 no meio
brilhoLonge 59.0 59.4 longe dele
bordaObj 32.0 32.4 5% da borda
sentado 18.0 18.4 SENTADO
ajoelhadoFora 18.0 18.4 AJOELHADO fora
luzFrente 59.0 59.4 LUZ NA FRENTE
raiva 18.0 18.4 raiva
figuraLuz 18.0 18.4 FIGURA DE LUZ
letra 0.3 0.7 TRAÇOS
arma 18.0 18.4 apontado
poseSalta61 52.0 52.6 ERGUIDA cai
jumpCut14 52.2 52.6 JUMP CUT
jumpCutAngulo 52.2 52.6 mesmo ângulo
jumpCutAnguloLimite 52.2 52.6 mesmo ângulo
roloCortado 32.0 32.4 o rolo cortado
arestaCenario 18.0 18.4 ARESTA de cenário
arestaDentro 18.0 18.4 ARESTA de cenário vertical
arestaMeioEscondida 18.0 18.4 ARESTA de cenário vertical
arestaHorizontal 18.0 18.4 ARESTA de cenário horizontal
poseSaltaBaixa 52.0 52.6 POSE salta
lamparina 18.0 18.4 LAMPARINA
k3PergLimite 32.0 32.4 o PERGAMINHO a
luzMenteFraca 59.0 59.2 LUZ atrás de pedro fraca
luzMenteLimite 59.0 59.2 LUZ atrás de pedro fraca
maoPeito 18.0 18.4 MÃO NO PEITO de servo
maoPeitoLimite 18.0 18.4 MÃO NO PEITO de servo
bracoMenor 18.0 18.4 BRAÇO em "<"
bracoMenorLimite 18.0 18.4 BRAÇO em "<"
copaCabeca 3.0 3.4 COPA de arbusto atrás da cabeça de pedro
copaCabecaLimite 3.0 3.4 COPA de arbusto atrás da cabeça de pedro
maoSalta 17.9 18.3 SALTA
maoSaltaLimite 17.9 18.3 SALTA
bracosW 18.0 18.4 BRAÇOS EM W
bracosWLimite 18.0 18.4 BRAÇOS EM W
punhosW 18.0 18.4 PUNHOS ALTOS EM W
punhosWLimite 17.9 18.2 PUNHOS ALTOS EM W
punhosJuntos 18.0 18.4 PUNHOS JUNTOS
punhosJuntosLimite 18.0 18.4 PUNHOS JUNTOS
darOmbros 18.0 18.4 palma para cima no QUADRIL
darOmbrosLimite 18.0 18.4 palma para cima no QUADRIL
darOmbros2Limite 18.0 18.4 DUAS palmas
maosDadas 35.6 36.0 de mãos dadas
glowChao 59.0 59.4 GLOW CORTADO NO CHÃO
glowChaoLimite 59.0 59.4 GLOW CORTADO NO CHÃO: degrau de 8
quietoFala 4.0 4.4 QUIETO: pedro fala
quietoMaoLimite 4.0 4.4 QUIETO: pedro com a mão erguida
quietoOlharLimite 4.0 4.4 QUIETO: pedro não desvia o olhar (look -0.30)
quietoCabecaLimite 4.0 4.4 QUIETO: a cabeça de pedro não vira para longe (cabeca -3.0)
quietoQueixoLimite 4.0 4.4 QUIETO: pedro sem baixar o rosto (queixo 0.15
naoCinto 10.7 11.35 PALMA DO NÃO no CINTO: jesus
naoCintoLimite 10.7 11.35 PALMA DO NÃO no CINTO: jesus com a palma aberta e o punho abaixo de v 540 por 7 quadros (> 6
naoOi 10.9 11.2 PALMA "OI": a palma de pé de jesus
naoOiLimite 10.9 11.2 PALMA "OI": a palma de pé de jesus 30.0
naoSemNega 10.7 11.6 NÃO sem a negação de cabeça: jesus (nega máx. 0.00
naoNegaLimite 10.7 11.6 NÃO sem a negação de cabeça: jesus (nega máx. 7.99
naoTrocaLimite 10.7 11.6 , 1 trocas de lado
naoErguida 10.7 11.6 NÃO com a mão direita de jesus ERGUIDA (v 500.0
naoErguidaLimite 10.7 11.6 NÃO com a mão direita de jesus ERGUIDA (v 559.9
glowDuro 16.0 16.4 GLOW COM BORDA DURA
glowDuroLimite 16.0 16.4 GLOW COM BORDA DURA: a peça 'q' salta 12.
raivaServo 38.0 38.4 RAIVA no rosto de servo
solCinza 59.0 59.4 PÔR DO SOL
solLimite 59.0 59.4 PÔR DO SOL sem cor quente: R − B 39
agarraLonge 37.8 38.2 AGARRA: a mão de servo
agarraLimite 37.8 38.2 AGARRA: a mão de servo a 3.0%
maoPescoco 38.0 38.4 MÃO NO PESCOÇO
maoPescocoLimite 38.0 38.4 MÃO NO PESCOÇO: a mão direita do servo a 6.0% do pescoço
cobraAlta 39.2 39.6 COBRA: a palma de servo fora da altura do peito (v 470
cobraLimite 39.2 39.6 COBRA: a palma de servo fora da altura do peito (v 489
apontaAlto 44.0 44.4 APONTA:
apontaLimite 44.0 44.4 APONTA: o braço de servo a 31°
escoltaToque 45.6 46.0 ESCOLTA COM CONTATO
escoltaToqueLimite 45.6 46.0 a 8.0% de
escoltaCurta 46.42 46.44 ESCOLTA: o colega anda só 33
roloSemMao 32.0 32.4 ROLO fecha sem a mão do rei
roloLimite 32.0 32.4 ROLO fecha sem a mão do rei (2.5
levantaNao 30.5 31.3 LEVANTA: a cabeça de servo sobe só
levantaLimite 30.5 31.3 LEVANTA: a cabeça de servo sobe só 14.9
saiPouco 53.97 56.45 SAI: o servo anda só
saiLimite 53.97 56.45 SAI: o servo anda só 33.2
mesaFatiada 16.0 16.3 MESA FATIADA
mesaLimite 16.0 16.3 MESA FATIADA
peleServo 18.0 18.4 PELE de servo fora da faixa
peleServoLimite 18.0 18.4 PELE de servo fora da faixa (-30.
jesusSorri 10.0 10.4 EXPRESSÃO de jesus proibida
reiCalmo 29.0 29.4 EXPRESSÃO de rei proibida
servoSorri 30.95 31.3 EXPRESSÃO do servo proibida ('serenoSorri'
servoFecha 30.95 31.3 EXPRESSÃO do servo proibida ('sereno'
faixaCoroa 29.0 29.4 ARESTA de cenário vertical
jesusMoldura 16.0 16.4 jesus DENTRO da moldura
arestaCoroa 29.0 29.4 ARESTA de cenário horizontal
L
