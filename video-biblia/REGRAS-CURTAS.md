# Regras curtas: o que mais reprova vídeos (leia ANTES do LEIA-ME)

Estes são os erros que mais voltaram nas revisões, da 026 à 055. Cada linha já reprovou pelo menos um vídeo.

## Pose e corpo
1. **Ajoelhado ou sentado no chão só com câmera ALTA em 3/4** (y − alvo.y ≥ 1,2). Visto de frente, parece um baixinho em pé. Sem câmera alta, deixe a pessoa EM PÉ e inclinada. (Já reprovou 5 vezes.)
2. **Nenhuma troca de pose por limiar** (`k>0.5 ? A : B`), por ciclo ou por corte. Todo verbo de mudança (levantar, sentar, cair, correr, aparecer) tem ~0,3–0,5 s de transição animada DENTRO do plano.
3. **Gestos perto da cabeça** (dedo erguido, mão na orelha, aceno): o cotovelo fica abaixo do ombro e não se soma aceno. Senão parece tchau ou coceira. O "não" é a palma à frente do peito.
4. **Mãos na altura da cintura com os cotovelos para fora parecem "mão na cintura".** Mão no peito fica em v≈490–520.
5. **Interpole o ALVO da mão, nunca os ângulos.** Em cartão inclinado (`lean`), o ponto de contato gira junto (pivô no pé).

## Enquadramento
6. **Quem a frase cita fica INTEIRO e visível** no 1º e no último quadro: meia-largura = dist × tan(fov/2) × 0,5625. Uma fatia na borda é pior que tirar a pessoa do quadro.
7. **Momento-título com o protagonista ≥40% da altura. Plano em que o verbo acontece com ≥25%.** O plano geral só situa e corta ANTES do acontecimento.
8. **Objeto-chave do verbo** (pão, rede, porta, coroa) ocupa ≥10–25% e fica desobstruído na palavra.
9. **Mesa:** o tampo fica ENTRE a câmera e quem está sentado, e ocupa ≤15% de baixo.
10. **Travessia ou corrida:** câmera FIXA, e a pessoa cruza ≥1/3 da largura. Passo com velocidade abaixo de 0,5 m/s parece andar no lugar.

## Rosto e efeitos
11. **Em fala(t,a,b,A,B), A e B têm os MESMOS olhos e sobrancelhas.** Medo, tristeza e súplica usam a boca falaN (nunca o sorriso do `talk`). O `surprised` parece alegria; para susto use `choque`.
12. **Efeito preso ao rosto** (lágrima, sopro, escamas) usa o rosto REAL da pose (ajoelhado, sentado, lean), sai PARA FORA do contorno e só desce. Nunca passa por nariz, bigode, barba ou boca.
13. **Brilho, glow ou nuvem perto de alguém fica ATRÁS do cartão**, nunca sobre a cabeça e nunca pintado no cartão (deixa translúcido). Confira em todos os planos (auréola com câmera alta).
14. **Nada translúcido em quem aparece ou some:** surge por ESCALA dentro da luz. O que é coberto por nuvem ou luz não reaparece depois.
15. **Brilho médio do quadro ≤215 e variação ≤30 em 0,5 s.** A transição de cor do céu passa por um tom intermediário claro.

## Objetos e cenário
16. **Objeto manipulado se move PELA MÃO** (trave, jarro, coroa, pão). O alcance do ik é ~0,48 m. **Toda porta que abre tem uma mão na folha.**
17. **Nenhum cartão dentro de objeto** (pedra, muro, banco, escada). Quem para na escada termina num patamar ou no chão.
18. **Imersão (batismo):** os olhos ficam SEMPRE acima da água, com a mão de quem batiza nas costas.
19. **Objeto erguido** (coroa, jarro) nunca termina sobre a cabeça de quem o segura. Ele aponta para o destinatário.

## Conteúdo
20. Deus só como luz, e anjos como silhuetas de luz. Nenhum texto, letra ou número. Nada de violência ou sangue.
21. **Personagem feminina em cena de carinho:** nada de bico, sobrancelha assimétrica ou olhar de canto. O rosto aponta para o objeto do gesto.

## Auditoria
22. Rode `node motor/audit.mjs historias/NNN` antes do render. **Teste cada regra nova com um caso que PRECISA falhar** (já houve y invertido em NDC). "Zero erros" de uma regra nunca testada não vale nada.
23. **Transição de cor do céu (azul ↔ laranja ou dourado):** use paradas da mesma família de cor, por exemplo azul → azul-claro → creme → dourado. Nenhum quadro da rampa pode ficar com max−min RGB < 25 enquanto a luminância estiver abaixo de 230, senão o céu fica cinza.
24. **Folha de porta que abre:** ninguém fica no raio da folha (dobradiça + largura). Confira que a folha aparece ao lado da mão.
25. **Adereço desenhado no cartão (pedra, moeda, anel) é pintado DEPOIS da mão e das palmas.** Confira o quadro da palavra-chave em resolução cheia.
26. **Visibilidade de figurantes decidida por PLANO, não por quadro.** Uma `fatia()` avaliada a cada quadro faz gente surgir ou sumir durante o movimento de câmera. Quem estava no plano anterior e cabe no quadro entra no `_foco`.
27. **Objeto pequeno que decide a história** (sorte, moeda, chave) ganha um close próprio, com ≥10% da altura, na palavra.
28. **A luz de Deus nunca é um disco redondo no quadro:** com céu claro, ele vira o sol. Use halo e coluna de luz vindos de fora do quadro, atrás do personagem.
29. **O que o versículo transforma** (onda que para, colina que nasce, linha riscada) ocupa ≥15% do quadro e se MOVE ≥15% da altura na tela. Medir só o tamanho não basta.
30. **Fala alegre: a boca é um sorriso aberto** (`falaAlegre`), nunca um "o", que parece espanto.
31. **A mão de alguém nunca cai dentro do rosto de outro.** Contato atrás de outro personagem (porta, ombro) se confere pela projeção na tela, e com criança (escala 0,72) o alcance cai para ~0,4 m.
32. **"Dar", "derramar" e "receber" precisam de um objeto VISÍVEL** (luz, fruto) que viaja até o destino e chega na palavra. "Receber" se faz com as mãos em concha viradas para cima; a palma voltada para a câmera parece "não".
33. **Meça a cor do céu no quadro RENDERIZADO**, na faixa de cima: max−min do RGB ≥25 quando a luminância está abaixo de 230. Um gradiente que parece certo no código pode sair cinza na tela.
34. **`lean` acima de ~12° corta o desenho dentro do próprio cartão** (a cabeça sai do canvas). Confira o topo da cabeça e o rosto já girados dentro do canvas.
35. **O efeito do clímax não encolhe no corte.** O fogo ou a luz que "consome" mantém, nos planos de detalhe, o mesmo tamanho ou maior. Efeito repetido (chamas, gotas) nunca fica em fila reta.
36. **Grito com braços erguidos e boca sorrindo parece festa.** Desespero e clamor usam olhos fixos firmes ou de choque com a boca em "O".
37. **Cena íntima de casal (noite, eira, bênção):** as cabeças nunca ficam juntas na projeção (mínimo de 25% da largura entre elas). Dois personagens de olhos fechados, lado a lado, à noite, parecem um casal aconchegado. "Aos pés" se mostra com câmera alta e de lado, com a cabeça de um junto aos pés do outro.
38. **Partida ("voltou", "foi embora"):** deslocamento LATERAL de ≥1/3 da largura, de perfil, com câmera fixa. Ir para o fundo de frente só faz a pessoa encolher.
39. **'corajoso' e 'focus' têm sobrancelhas de raiva.** Não servem para lealdade, humildade ou ternura. A expressão de 'ternura' olha PARA BAIXO, para o objeto do carinho.
40. **Transferência de A para B (fio, luz, mensagem):** origem, trajeto e destino ficam no MESMO quadro, e o fio passa NA FRENTE ou acima dos cartões. Se a conta some atrás de alguém, não existe na tela.
41. **Coluna de luz divina a ≥15% da largura da borda,** calculando a meia-largura no z DA COLUNA, não no do personagem.
42. **Meça o contraste do efeito no render:** luz sobre fundo claro (toalha creme, parede laranja) some. O efeito precisa de luminância ≥40 acima do fundo. Se não der, escureça o fundo.
43. **Troca de objeto 3D para desenhado (pão, cálice) DENTRO do plano**, com a mão já encostada, com o MESMO tamanho e a mesma silhueta na tela (o pé do cálice continua). Meça a altura em pixels no último quadro 3D e no primeiro desenhado.
44. **Objeto partido mostra o miolo claro e a borda rasgada virados para a câmera**, acima do tampo e a ≥15% das bordas. Dois lóbulos redondos com uma fenda e as mãos no meio não se leem como pão e podem ser mal interpretados.
45. **Entrega entre dois sentados lado a lado no vertical:** use um insert das mãos, com o objeto ≥10% da altura. O plano a dois sobra >50% de parede. A regra "cabeça abaixo de 60%" vale também para dois no foco.
46. **Na passagem de mão em mão, o objeto está em EXATAMENTE um dono em todos os quadros.** Esconda o adereço de cenário do mesmo tipo atrás de quem recebe. Chama ou luz como metáfora usa cor saturada e contorno: cone creme sobre toalha creme parece chapéu de festa.
47. **Entrega dentro de insert ainda é entrega:** o objeto faz o trajeto por interpolação entre as mãos, que se encostam. Na AUDIT do `_dar`, um salto acima de 5% da largura ou uma mudança de tamanho acima de 15% entre dois quadros seguidos é ERRO.
48. **Recolher o braço depois de um gesto também mantém o MESMO lado de cotovelo** (use `ikRamo` com o mesmo sinal, nunca o `ik()` que escolhe sozinho). Na AUDIT, o cotovelo que troca de lado do segmento ombro–mão entre dois quadros é ERRO.
49. **Peças empilhadas** (degraus, bordas, lajes) nunca têm a face de cima no MESMO plano de outra: desloque 1–2 cm ou use polygonOffset, e use `near` ≥0,1. Confira uma tira de quadros seguidos: textura que aparece e some é defeito (z-fighting).
50. **Ação divina que transforma algo** (confundir, tocar, mudar): a origem da luz aparece no MESMO quadro do alvo, com faíscas contrastantes que chegam ao alvo antes da mudança. Se a fonte fica atrás do cenário, a ação não existe na tela.
51. **Partida não justifica gente pequena:** calcule a distância em que a pessoa tem ≥25% da altura e ainda cruza 1/3 da largura. Quase sempre as duas coisas cabem. Rampa de céu "de tarde" também cai na regra 23: meça cada quadro dela.
52. **Figurante cortado na borda de cima com câmera alta vira corpo sem cabeça.** A regra 6 vale para TODO cartão visível. Na AUDIT: cabeça fora do quadro com o tronco dentro = ERRO.
53. **A regra 1 numérica não basta:** se a roupa ou o manto esconde joelhos e solas, o ajoelhado lê como baixinho. Pose no chão só com um marcador visível (assento, joelho, sola, dobra da barra no chão); senão, em pé e inclinado.
54. **O céu se mede em TODA a altura visível**, em faixas a cada 5% até o horizonte, não só na faixa de cima.
55. **Objeto-chave da mesma cor da roupa de quem o segura some.** Ele precisa de ≥40 de diferença de luminância, ou de um matiz distinto, contra as roupas dos DOIS donos. Manto ou capa fica ATRÁS do braço que gesticula; mão sem braço visível = ERRO.
56. **Verbo violento trocado por ação branda** (matar → tirar a canga): o objeto da ação substituta percorre ≥15% da altura na FRENTE do corpo, com expressão neutra.
57. **Ajoelhado ao lado de alguém em pé:** câmera a ≥35–40° de cima (atan((y−alvo.y)/dist)) ou de perfil, com as solas visíveis atrás da barra. Medir só a diferença de altura não basta a longa distância.
58. **Gesto de "você" ou "tu":** palma para CIMA, com a mão estendida na direção de quem é apontado. Palma vertical virada para a câmera lê como "pare" ou "oi".
59. **Parábola ou metáfora que a narração não conta** precisa de moldura na tela: quem conta, depois a história num tom distinto (o dourado da lembrança), depois a volta ao rosto. Sem moldura, o símbolo vira fato literal.
60. **Objeto escondido atrás de alguém:** o braço que segura continua visível (dobrado para trás). Apagar o braço deixa a pessoa maneta. No fundo, nada igual ao objeto escondido.
61. **A luz da bênção ou do perdão cai SOBRE quem a recebe** (a poça encosta na pessoa) e fica no mesmo lugar em todos os planos da cena. Luz sobre um objeto vazio passa o sentido para o objeto. Aço sob luz quente vira madeira: meça a cor no render. Espada cravada no chão lembra túmulo.
62. **Adereço com pinos ou pés (canga, grade, escada deitada) vira móvel conforme a orientação.** Pinos para baixo com viga horizontal parecem mesa. Meça o adereço comprido em pixels: as duas pontas a ≥5% das bordas, e nenhuma ponta sobre o cartão de alguém.
63. **"Levanta" se mede no topo da cabeça, em pixels, antes e depois: ≥15% da altura da TELA.** Pose sentada com o assento e o objeto da cena (fogo) inteiros e a ≥5% das bordas.
64. **Subir a câmera para o ajoelhado ler afasta a pessoa.** Recalcule a distância e o fov para manter ≥25% no verbo e ≥40% no momento-título. Ângulo e tamanho se conferem juntos, no mesmo quadro. Baixar o mínimo da AUDIT não é correção.
65. **Metáfora com dois lados (balança, cabo de guerra):** os DOIS lados ficam no quadro em todo plano que a cita. Objeto-chave cortado pela borda = ERRO.
66. **Nenhuma piscada programada a ±0,3 s de uma palavra-chave** (verbo ou chegada de objeto). Olho fechado na palavra apaga a reação.
67. **Céu de dia: a faixa logo acima dos telhados é a que fica cinza.** Meça ali. Horizonte creme com topo azul-ardósia dá cinza no meio.
68. **Cenário reaproveitado vaza no plano seguinte:** confira as bordas de cada plano novo. Nenhum pedaço de cruz, nuvem ou árvore pode ficar cortado.
69. **Depois de cada correção, confira o VERBO de novo:** encurtar ou achatar um arco para cumprir outra regra pode mudar o verbo ("jogar" vira "pôr").
70. **Personagem na frente de um adereço com travessão** (balança, canga, cruz, cabide): o travessão nunca passa atrás do pescoço ou dos ombros na projeção, senão parece que ele carrega o objeto nos ombros. Na AUDIT, barra horizontal sobre o cartão entre o queixo e o cinto = ERRO.
71. **Pupilas no alto de olhos arregalados leem como "revirar os olhos".** "Maravilhado olhando para cima" se faz erguendo a cabeça, com as pupilas no centro. Mudar uma troca de expressão de lugar leva junto a piscada: confira ±0,3 s em volta do NOVO horário.
72. **Troca de expressão nunca passa por olhos fechados com sobrancelha em V:** de triste para alegre sai um quadro de raiva. Troque com os olhos abertos, sobrancelha neutra primeiro, fora de ±0,3 s da palavra.
73. **Líquido derramado sai de um gargalo a ≥1 largura de cabeça do rosto e cai para baixo.** Frasco deitado perto da boca lê como beber. Fio ou gotas dentro da caixa do rosto = ERRO.
74. **Prostração ("aos pés", beijar):** a cabeça fica acima do tampo de qualquer objeto à frente, e o rosto se vira para os pés. Cabeça na altura do chão com o corpo em diagonal lê como deitada. Rosto coberto >15% pelo cenário = ERRO.
75. **"Fulano fala com alguém" usa palma PARA CIMA na pose-base.** A palma vertical voltou em 5 planos de um mesmo vídeo, então corrija a pose padrão, não o plano.
76. **Figurante entre a câmera e um nome do foco entra na checagem de oclusão:** quem recebe a fala não pode ter a boca coberta. **Insert de detalhe com uma pessoa citada:** ou ela fica inteira, ou totalmente fora do quadro.
77. **Os antebraços nunca se cruzam na frente do tronco** (palmas abertas, maravilhado): cada mão fica do seu lado do corpo, com o cotovelo para fora. Antebraços que se cruzam na tela = ERRO.
78. **Dois planos seguidos da mesma câmera com menos de ~15% de diferença de tamanho e de posição formam um jump cut.** Junte os dois num movimento contínuo ou mude claramente o ângulo. Isso vale sobretudo quando um plano é dividido para ganhar tamanho.
79. **Anjo ou serafim usa asa de PENA** (contorno arredondado, penas sobrepostas). Membrana com nervuras e borda recortada lê como morcego ou demônio. A cabeça de luz não mostra as orelhas do cartão.
80. **Luz para UMA pessoa num plano a dois:** o eixo da coluna fica, na projeção, dentro da meia-largura do cartão de quem recebe, e o outro personagem fica fora do cone. Coluna no vão entre os dois = ERRO.
81. **Corte entre planos seguidos do mesmo personagem:** a pose das mãos e a expressão no corte são iguais, ou a mudança fica animada dentro de um dos planos.
82. **O CAMINHO da mão entre duas poses também obedece à regra 4:** nenhum quadro intermediário com a mão no quadril e o cotovelo para fora por mais de ~0,1 s. A "mão no peito" fica a ≥2/3 da distância do cinto ao queixo.
83. **Objeto pequeno e redondo na ponta de um bastão, junto da boca, com sorriso, lê como pirulito.** A ferramenta mostra o mecanismo (as duas pontas da tenaz), a brasa tem brilho e textura, e o rosto fica neutro durante o toque.
84. **Fundir dois planos cria trajetos novos:** o gesto que sumia no corte agora atravessa a tela. Confira o caminho da mão quadro a quadro contra as regras 4 e 77.
85. **Concha ou "receber":** as mãos ficam lado a lado, cada uma do seu lado da linha do meio. Elas nunca cruzam o meio.
86. **Casa em corte:** tirar a parede da frente não basta. A borda da laje que sobra vira uma viga que corta o que desce. Objeto que desce sobre um grupo passa por uma faixa da tela sem rostos.
87. **Luz divina e luz prática com a mesma origem** (sol pelo buraco, janela) não se distinguem. Apague a luz prática no plano do milagre, ou mude a cor e a forma da luz divina.
88. **Plano dividido sem mudar a câmera não é corte.** Confira que o objeto do verbo de cada plano (a multidão que bloqueia) aparece de fato.
89. **"Sentado" sem assento visível lê como meio corpo afundado no chão.** Céu dentro de uma sala só aparece pelo buraco ou pela janela da história.
90. **Braços cruzados de propósito para desconfiança são permitidos** (exceção à regra 77), desde que o rosto não sorria. Corte de interior escuro para exterior claro também conta na regra 15.
91. **Meça a luz da bênção na região ATRÁS do cartão de quem recebe.** Câmera alta sobre areia clara apaga a luz: quem recebe precisa de um fundo escuro atrás (céu, sombra, tenda).
92. **"Sentado" exige o assento DENTRO do quadro e reconhecível, com o joelho dobrado à mostra.** Assento coberto mais de 70% pelo próprio cartão = ERRO. O assento nunca corta o cartão de quem está atrás.
93. **Objeto "na mão" com os braços abertos: a mão encosta no objeto** (distância > 2,5% da largura = ERRO). "Vinho" mostra o líquido escuro na palavra, não só a jarra.
94. **Chão morto:** faixa sem textura (max−min RGB < 5) ocupando mais de 35% da altura = ERRO, também à noite.
95. **Bênção ou respeito entre dois:** as cabeças nunca se sobrepõem na projeção. Quem está de olhos fechados não se inclina para o outro.
96. **Defeito numa função de transição (concha, receber) se repete em TODOS que a usam.** Corrija a função e confira cada plano que tem esse verbo. Na AUDIT, ≤1 quadro a 30 fps com a mão no quadril.
97. **Objeto que chega a um destino:** o destino (a concha) já está formado ~0,3 s antes. Partícula parada num ponto vazio vira um medalhão.
98. **Jato ou fio de água que termina nas mãos nunca mostra a ponta do tubo:** a água enche a concha e transborda. Coluna de luz num plano SOLO fica atrás do cartão, centrada.
99. **Lágrima que nasce na altura da orelha, sem rastro do olho, lê como suor:** precisa de um traço ligando ao canto do olho. Corte para uma lembrança ou para outra hora do dia conta na regra 15 (meça os dois lados do corte).
100. **Quando uma pose passa de "sentado" para "em pé", todo gesto que era "no colo" sobe para o peito ou vai para a frente.** Senão cai na cintura e quebra a regra 4.
101. **Objeto retangular grande (maca, porta, tábua) nunca é filmado pela ponta nem pela aresta:** de ponta parece cadeira, de aresta vira barra. A face maior fica a ≤45° do plano da imagem.
102. **"Pegar" começa e termina no MESMO plano:** a mão encosta e o objeto sobe. Corte de mãos vazias para objeto já no ombro = ERRO.
103. **Coluna de luz que não encosta na origem nem no chão parece chama ou fogueira.** Ela é contínua, da fonte até a poça.
104. **A direção de tela de quem parte se mantém entre os planos.** Objeto levado na frente do corpo esconde os braços (mão sem braço = ERRO, regra 55). A regra 15 se mede em janela deslizante de 0,5 s.
105. **Posições fixas na praça trazem figurantes para os closes.** Confira cada close: figurante meio escondido atrás do protagonista, ou com o rosto coberto, sai do quadro ou muda de lugar.
106. **Lágrima de choro sai do CANTO DO OLHO** (traço ligado ao olho, descendo pela bochecha por fora do contorno). Gota solta ao lado da orelha ainda parece suor.
107. **O símbolo ganha sentido pelo contexto:** amarelo inflado dentro do rio parece colete salva-vidas, e disco dourado com contorno junto de "herdeiro" parece moeda. Confira cada símbolo num quadro sem áudio: "o que um estranho diria que é isto?"
108. **A função de troca de expressão nunca força piscada sem passar pelo filtro da palavra-chave (±0,3 s).**
109. **Aresta vertical do cenário encostando no topo de uma cabeça parece fio de marionete** (< 2% da largura = ERRO).
110. **Batismo filmado de frente faz a "mão nas costas" aparecer no pescoço.** Filme em 3/4 do lado de quem batiza, com quem é batizado inclinado 25–35° para trás.
111. **Ambientes que se alternam (terraço, praça, lembrança) precisam de uma tabela de luminância casada desde o início.** A lembrança de noite cai na regra 15 em todos os cortes.
112. **Comentário de linha no meio de atribuições desliga a AUDIT do plano.** Plano com `_foco` e `_alt = 0` = ERRO. Areia ou poeira que sobra no chão tem volume e tom mais claro que o chão; senão parece sujeira.
113. **Quem estava na cena continua nela:** uma sala que se esvazia entre planos apaga o "no meio da multidão". Palavra de grupo (multidão, povo, todos) num plano sem figurantes = ERRO.
114. **"Abrir caminho" é um verbo dos OUTROS:** quem está no trajeto recua ANTES de quem passa chegar. Objeto retangular em pé diante de um vão de porta parece a folha da porta.
115. **Batismo em 3/4: quem é batizado inclina para LONGE de quem batiza.** Inclinar para o lado dele põe uma cabeça sobre a outra e lê como carinho.
116. **Raios com contorno acima da cabeça parecem coroa.** Nenhum traço com contorno passa do topo da cabeça.
117. **Ao aproximar a câmera de um par numa praça com lugares fixos,** quem está nas fileiras de trás cai bem atrás das cabeças da frente. Confira a sobreposição de cabeças em todo plano criado numa correção.
118. **Saco ou bolsa 3D:** fundo chato, nervuras verticais regulares e gargalo leem como vaso. Saco tem assimetria, boca franzida com cordão e dobras irregulares de pano fosco. O "vazio" é pano caído em dobras, nunca uma forma rígida encolhida.
119. **Esvaziar ou perder exige o destino visível do conteúdo** (moedas escorrendo e saindo do quadro). "Vazio" não mostra nada na boca.
120. **A regra 109 vale para troncos e postes:** confira em todos os quadros da travessia e na pose final.
121. **Gesto estendido numa fila de gente em pé:** mãos de vizinhos a menos de 8% da largura parecem "de mãos dadas".
122. **As palavras-chave (KEYS) incluem as que qualificam a expressão** ("sem tremer", "firme"). Adereço carregado (cruz, cajado) também fica a ≥5% da borda no 1º quadro.
123. **Lágrima tem comprimento máximo:** o traço tem no máximo 1/4 da largura do olho e só desce. De costas ou mostrando a nuca, sem lágrima.
124. **Gesto aos pés de alguém sentado:** a cabeça e o objeto de quem está aos pés ficam ABAIXO da linha dos joelhos dele. Prefira um insert baixo e de lado, com só os pés, as mãos e o perfil, e o colo fora do quadro.
125. **Cabeça curvada para a frente nunca mostra o "disco da nuca"** (parece bola ou careca). Use perfil ou 3/4 com o rosto inclinado.
126. **Tirar uma peça do cenário revela a que estava atrás.** Toda remoção pede uma nova checagem de contorno nos closes daquele lugar.
127. **Ação íntima aos pés de quem está sentado:** use um insert 2D baixo e de lado, no traço e na paleta dos cartões, com o fundo 3D desfocado. O colo fica fora do quadro, a cabeça de perfil junto aos pés e o objeto vem do chão, do lado de quem faz o gesto. (Resolveu as regras 1, 37, 53 e 57 e o risco de conteúdo no v73.)
128. **Coluna de luz em close:** se é mais estreita que a cabeça e a poça não aparece, ela parece uma antena ou um raio na cabeça. Em close, use contraluz atrás dos ombros. A coluna fica só nos planos abertos, mais larga que os ombros, com a poça à vista.
129. **Quando quem recebe a luz está no colo (bebê) ou é um objeto carregado,** a luz mira o que é carregado, nunca a cabeça de quem carrega.
130. **Jump cut com troca de fundo também conta:** a regra 78 se mede no personagem, não no cenário.
131. **Verbos de olhar** ("virar para", "olhar para") exigem a cabeça e as pupilas girando para o alvo dentro do plano. Passagem de tempo ("cresce", "anos depois") corta NA palavra (±0,3 s).
132. **Ombros em T** (cotovelo na altura do ombro, palma junto ao ombro) parecem bandeja ou robô. Num close, nada encosta no contorno da cabeça (nuvem, objeto). A ponta de um adereço vertical (cajado) nunca termina no rosto nem na barba.
133. **Segurar um cesto ou bandeja na cintura com os cotovelos para fora também parece mão na cintura.** Objeto carregado fica no peito (v≈490–520) ou com os cotovelos colados ao corpo.
134. **Objeto que se divide começa com as partes encostadas** (partes a >2% de distância no primeiro quadro = ERRO). Conta na tela (5+2, 12): cada item separado, sem sobreposição e com ≥3% da altura.
135. **"Dar" precisa de distância:** origem e destino a menos de 8% da largura = ERRO. A mão que leva um objeto da cor da pele precisa de manga contrastante ou de ≥25 de diferença de luminância.
136. **Câmera muito alta transforma lago ou mar num "céu" azul chapado.** Num pôr do sol, o horizonte fica no quadro. Figurante cortado reto pelo terreno na altura do queixo vira cabeça flutuando.
137. **Pão 3D é achatado, com cortes na casca e tom dourado-castanho, sem brilho especular.** Esfera laranja lisa parece ovo ou laranja.
138. **Peça de cenário presa a um plano (`fixo`) fica escondida em todos os outros planos.** Objeto sem apoio (ramo solto, panela tombada sem pivô) = ERRO.
139. **No close, nada do horizonte (ameias, cidade, morro) a menos de ~3% da altura do topo da cabeça.** Ameias somadas ao brilho da coluna fazem uma coroa.
140. **O limite do contador da AUDIT segue a regra escrita.** Teste o limite exato (2 quadros) com um caso que precisa falhar. Onde a coluna de luz cruza um objeto, o reflexo quente parece fogo. Glow no chão tem alfa zero na borda do quad.
141. **A mão de luz tem brilho próprio, sem contorno escuro, e o pulso se desfaz num raio vindo da fonte dentro do quadro.** Cor de pele com contorno escuro parece uma mão comum.
142. **A mesma pose-base para emoções opostas (louvor e dúvida) lê como a mesma emoção.** A diferença vem do rosto e da cabeça: sobrancelhas, inclinação, ombros.
143. **Adereço esticado numa correção (cajado mais alto) entra de novo na checagem de borda, nuvem e aresta.**
144. **Ao copiar a auditoria de uma história anterior, confira se ela tem as regras das histórias MAIS NOVAS.** A 078 perdeu a `nuvemCortada` porque veio da 076. Prefira copiar sempre da história aprovada mais recente.
145. **Ferramenta com cabo (arado, enxada) vista pela ponta vira um quadradinho no peito.** O cabo aparece como haste, com ≥10% da altura.
146. **Líquido passado entre dois personagens lado a lado nunca vai na horizontal** (fila de gotas parece colar ou terço). O fio desce do gargalo à palma, pelo menos 70% na vertical.
147. **Vapor ou fumaça atrás de um grupo nunca se alinha com uma cabeça na projeção.**
148. **Capa curta com as mãos encostando na borda de baixo parece "segurando um pão".** Sentado, a capa continua nos ombros.
149. **Câmera que acompanha quem anda anula "seguir" ou "partir".** O deslocamento se mede na TELA. Cena igual já aprovada não isenta de regra escrita depois: reconfira contra as regras atuais.
150. **Mão de luz que encosta na boca vindo de baixo, com um dedo erguido, lê como "psiu".** O toque divino vem de cima e de fora, nunca do corpo de quem recebe. Raio horizontal somado à coluna vertical forma uma CRUZ: ligações entre luzes só na diagonal.
151. **Mudar uma pose-base exige rever, quadro a quadro, todos os planos que a usam,** incluindo o caminho até ela. Afrouxar uma regra da AUDIT pede um caso de teste daquilo que ainda precisa falhar.
152. **Adereço de opressão (canga, corrente, viga) nunca fica na linha dos ombros com as mãos erguidas ao lado da cabeça:** lê como pelourinho. O fardo vai na frente do peito, com o corpo curvado. Ser o objeto do texto não anula a regra 70.
153. **Verbo de disputa (puxar, brigar por) exige posse antes e depois:** o objeto começa num apoio, é agarrado NA palavra e se desloca ≥15% da largura.
154. **Toque "no ombro" se mede no ponto de contato:** a mão fica a ≤3% do ombro. Mão que pousa num objeto que o outro segura lê como pegar ou dar.
155. **Objeto partido que se junta de novo:** as bordas se encostam com uma única linha de emenda. Metades sobrepostas com dois contornos rasgados parecem ovo rachado.
156. **Plano final da praça traz TODOS os figurantes vistos nos closes daquele lugar.** Mão estendida num close fica a ≥5% da borda (mão cortada = ERRO).
157. **Mudar a escala de um objeto durante um movimento de câmera não engana quando um objeto igual fica no quadro como régua.** Mesmo tipo com escala >15% diferente no mesmo quadro = ERRO (fora da janela do milagre).
158. **O filtro de piscada vale também para instantes de AÇÃO** (contato da mão, pouso, chegada de objeto), não só para palavras.
159. **Em insert de mão, a mão que sai do objeto fica aberta ou de lado.** Dorso de punho fechado sobre o objeto lê como soco. A mão nunca é desenhada por dentro do objeto.
160. **Elemento fixo do cenário (lago, céu, chão) tem a mesma cor em todos os planos do mesmo lugar e hora.** Água sem textura conta como chão morto.
161. **Mão com dois dedos esticados e o polegar erguido parece revólver de dedo.** Mão de luz ou de gesto usa dedos juntos e polegar recolhido. Toque no rosto vem de cima ou da frente, nunca na horizontal pela lateral. Opção mais segura para "tocar a boca": a ponta de um feixe de luz, sem mão.
162. **Corrigir uma leitura errada ("psiu") pode criar outra ("arminha").** Toda troca de forma de um símbolo passa de novo pelo teste da regra 107, em quadro cheio e sem áudio.
163. **Contorno claro recortado em pontas sobre uma peça escura parece líquido escorrendo** (babador). Peça que se transforma (dobrado → capa) não dobra de área num quadro. Solução já aprovada para manto: reaproveite a da história 069.
164. **Transbordo nunca escorre colado à roupa** (vira fileira de botões). Objeto passado entre dois lado a lado não some atrás do braço de ninguém. Porta com dobradiça: a mão fica visível na folha DURANTE o giro.
165. **Com a câmera em movimento contínuo, decidir quem aparece por amostragem ainda deixa fatias.** Use a projeção de TODOS os quadros do plano, ou aumente a margem conforme a velocidade da câmera na tela. Corrigir a cor de um elemento não pode mudar o enquadramento (confira horizonte e céu).
166. **"Na frente" se confere no RENDER.** Adereço que precisa ficar à frente do corpo cobre o tronco na projeção, e as mãos encostam nele. Viga visível dos dois lados do pescoço com as mãos soltas = ERRO, seja qual for o z declarado.
167. **Adereço de apoio (banco, pilar) nunca fica entre a câmera e as pessoas.** Bloco vertical em primeiro plano cobrindo ≥30% do tronco de alguém lê como lápide ou púlpito. Depois que o verbo dele acontece, sai dos planos.
168. **Correção declarada de uma pose:** confira a 30 fps a TRANSIÇÃO de chegada, não só a pose final. Ao refazer o enquadramento de um plano geral, reconfira as regras 6, 68 e 113 para cada pessoa citada.
169. **"Construir" acontece na tela:** o estado da obra no 1º quadro de um plano é o do último quadro do plano anterior. O material de apoio já existe antes e sai dos planos quando se esgota. Nada sobra depois de o texto dizer que foi consumido.
170. **Escolta sem violência:** quem conduz anda ao lado, sem contato de mãos (≥8%), e o grupo se desloca ≥1/3 de lado. Coluna de luz com alfa baixo sobre céu azul fica cáqui: meça a cor DA COLUNA no render.
171. **Chamas com contorno atrás de uma cabeça parecem coroa ou cabeça em chamas.** Exclamação de culto usa assombro reverente, não sorriso aberto com bochecha corada. Oferta coberta lembra a forma e a cor do animal citado (regra 107).
172. **O med.mjs tira a média da linha inteira** (céu azul + parede laranja dá "cinza" falso). O céu se mede só nos pixels de céu. O filtro de piscada usa o intervalo inteiro da palavra (início −0,3 até fim +0,3) e evita os primeiros 0,2 s de cada plano.
173. **"Apontar para algo distante":** a mão fica na linha ombro→alvo (>30° de desvio = ERRO). Antebraço pendurado aponta para o chão. Plano com palavra de grupo sem `_grupo` declarado deixa a AUDIT desligada.
174. **A regra 156 (mão a ≥5% da borda) vale em TODO quadro do caminho do gesto.** Copa de árvore atrás da cabeça parece cabelo ou chapéu. Insert de "entrar" (toca, porta) recorta pela forma do buraco, nunca com corte reto.
175. **"Olhar para trás" abaixo de ~30% da altura não se lê só com as pupilas:** precisa da cabeça de perfil ou de um close. Ferramenta segurada com câmera alta em 3/4: confira a regra 77 (o ik cruza os antebraços).
176. **Braço em T como pose-base** (cotovelo na altura do ombro, antebraço pendurado, palma para cima) parece garçom ou robô. Corrija a pose-base, não os planos.
177. **Insert de mão não é zoom do cartão:** ampliado, o braço vira tubo e a mão some. Use insert 2D desenhado, com a mão de quem dá encostada no objeto em TODO quadro até o pouso.
178. **"Sentado na cama" com o cartão de frente parece em pé.** Acordar = deitado → sentar com a coberta, ou de perfil com a coxa visível sobre o colchão.
179. **A contagem (regra 134) vale NA palavra que diz o número.** Rachadura feita de traços retos soltos forma letras (use células fechadas). Adereço de identidade (nemes, coroa) só no protagonista.
180. **Plano criado numa correção para "ver melhor" um verbo:** confira a 30 fps que o líquido ou o objeto TOCA o destino. Câmera mais baixa ou mais perto revela os pés de quem estava escondido: sombra de pé sobre a face de cima de um bloco = "em pé em cima dele".
181. **Peça criada para resolver um plano (penedo, apoio) passa a fazer parte do lugar:** ou existe desde o primeiro plano daquele lugar, ou fica escondida fora do seu plano. "Fixo" declarado não basta: confira nos planos vizinhos se ela aparece cortada ou surge no corte.
182. **Ao pôr a câmera "3/4 por trás", confira de que LADO ela está:** isso decide se a direção de tela se mantém (regra 104). Animal ou objeto citado pelo nome fica inteiro NA palavra do nome, não só na do verbo.
183. **"Mão no peito" é a palma DEITADA sobre o peito.** Palma vertical virada para a câmera lê como "oi" ou "juro". "Apontar para longe" termina com o antebraço na diagonal, longe da cabeça; dedo erguido ao lado da cabeça lê como "espera um pouco".
184. **Câmera alta sobre gente em fileiras:** quem está na frente cobre quem gesticula atrás. Confira a regra 105 para quem FAZ o gesto, não só para quem é citado.
185. **Mão a menos de 3% do contorno da cabeça de OUTRA pessoa = ERRO** (o braço estendido que corrigiu o "T" foi parar no turbante do guarda). "Sem violência" se mede na PROJEÇÃO: vários animais cobrindo na tela um que encolhe leem como ataque.
186. **Animal-símbolo aparece de perfil ou 3/4 na palavra:** de cima ou de frente perde a silhueta (vaca vira crocodilo ou cabra). Quem está num plano elevado nunca fica, na tela, logo acima de uma cabeça da frente.
187. **Nunca decida um lado da tela projetando um ponto que pode estar atrás da câmera** (o x sai invertido). Quando a câmera troca de lado, confira no quadro cheio para onde olha quem mira um alvo. As palavras-chave incluem a última palavra da fala quando ela coincide com o auge do gesto.
188. **A auditoria mede o desenho, não o alvo declarado** (v86): a `maoOmbro` mirava `poseCartao(...,585)`, que no cartão fica no PEITO. A auditoria conferia o alvo e passava, mas a mão pousava no braço ou no cotovelo. O "ombro" tem de ser o ombro do desenho (v≈500–510), e é preciso um caso `?teste=` com a mão a 10% do ombro que FALHE.
189. **Rosto coberto conta como sobreposição** (v86): um turbante ou chapéu da fileira da frente sobre o olho ou a bochecha de quem está atrás reprova, mesmo sem cabeça sobre cabeça.
190. **Base copiada no meio da revisão herda os defeitos dela** (v87 copiou a 085 antes das correções e repetiu a mão no ombro e o rosto coberto). Quando a história-base é aprovada depois que você a copiou, puxe de novo as funções e a auditoria finais dela antes de entregar.
191. **Não invente recurso novo de desenho no meio de uma correção** (v87: o giro `p.vira` apagou as orelhas, a barba virou uma cunha e a boca saiu do bigode). Use primeiro os recursos já aprovados (inclinar, pupilas, queixo, "erguer o rosto"). Se um recurso novo for mesmo preciso, olhe-o em close quadro a quadro em cada personagem que o usa (com barba, véu ou turbante) antes de entregar.
192. **Jump cut também se audita, não só se olha** (v89: 4 cortes com a mesma pessoa a menos de 15% de diferença de tamanho e menos de 10% de deslocamento, e a auditoria deu zero). Compare na auditoria cada nomeado entre o último quadro de um plano e o primeiro do seguinte: uma diferença abaixo desses limites é ERRO, a menos que o fundo E o ângulo mudem claramente. Junto, confira a pose (regra 81): as mãos erguidas no fim de um plano não podem aparecer baixas no começo do outro.
193. **Figurante também é auditado** (v91: a coluna de luz deixou um figurante translúcido e uma cabeça cobriu o rosto de outro, e a auditoria deu zero porque só confere os nomeados). Rosto clareado (máximo de +25%) e rosto coberto valem para TODOS os cartões visíveis. Nunca use `_alt=0` num plano com verbo para esconder gente pequena.
194. **Nunca mude a cor de pele, cabelo ou roupa de um cartão para fazer "luz"** (v96: o `acende()` tingia o cartão de escuro e clareava, e uma morena virava loira de pele clara. Sem som, isso lê como "a luz deixa as pessoas brancas", um risco sério de conteúdo). Luz que chega se mostra com brilho ATRÁS do cartão e troca de expressão. A auditoria trata variação acima de 15% na cor média do rosto da mesma pessoa, no plano ou no corte, como ERRO.
195. **Cabeças encostadas se medem no contorno DESENHADO, não por um raio em metros** (v96: três rodadas reprovadas porque raios de 0,30/0,22 m não cobriam orelhas, cabelo, véu e turbante do cartão). Projete o contorno da cabeça do cartão, com os acessórios, para pixels. Qualquer par de cartões visíveis precisa de um vão ≥1% da largura entre os contornos. O caso que falha usa as posições que foram reprovadas.
196. **SENTADO DE FRENTE LÊ EM PÉ: já é a 4ª reprovação** (v97: Maria "aos pés", Jesus no banco). O cartão só lê sentado se ficar de través para a câmera, com o assento visível e a coxa à mostra, ou num insert 2D baixo e de lado. "Aos pés de" pode ser ajoelhado com câmera alta em 3/4 e as solas visíveis. Antes de render, olhe UM quadro de cada plano com gente sentada e pergunte: "um estranho diria sentado?".
197. **Afastar para separar cabeças não pode esticar o braço do toque** (v98: com 0,80 m entre eles, o braço no ombro virou uma barra horizontal, lida como "empurrar", e as outras mãos foram parar na barriga com o cotovelo para fora). Separe as cabeças pelo ângulo de câmera e mantenha o toque com o cotovelo dobrado, abaixo do ombro (~0,60–0,65 m). A auditoria acusa mão entre o cinto e 2/3 do caminho até o queixo, com cotovelo para fora, por mais de 0,2 s.
198. **Quadro isolado sem brilho = estado que não é função do tempo** (v102 e v92: um efeito preso a um cartão, como contraluz, coluna ou glow, era posto ANTES do `P_` e usava a posição do quadro anterior; falhava no 1º quadro de um plano e no início da fatia de cada worker). O `render(t)` tem de dar o mesmo quadro com qualquer histórico: nada criado de forma preguiçosa nem acumulado de quadros anteriores (pools, glowT, contadores). Depois do render, procure no MP4 quadros cuja média de brilho cai mais de 3 em relação aos dois vizinhos (script `scratchpad/dips.mjs`).
199. **Personagem de barba longa (Jesus, Paulo, Moisés): nenhuma mão a menos de 3% do contorno da própria barba**, seja punho, palma ou concha (v105, v106 e v107 reprovaram por "coçar a barba" ou "oi"). A mão no peito fica ABAIXO da ponta da barba. Copie a checagem que mede o contorno desenhado da 104-mateus13-tesouro.
