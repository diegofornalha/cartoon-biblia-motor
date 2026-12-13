> **Acervo.** Este guia descreve o formato antigo (um `main.js` por história em `historias/`). Para uma cena nova,
> use a `lib/`: o contrato está em `CONTRATO.md`, o passo a passo em `MANUAL.md` e as ferramentas em `tools/`.

# Motor dos vídeos bíblicos (estilo Cartoon 3D)

> **LEIA PRIMEIRO `REGRAS-CURTAS.md`**: são as 22 regras que mais reprovaram vídeos. O resto deste arquivo traz o detalhe e o histórico.

Vídeo vertical 1080×1920 a partir de um áudio narrado e do .json com o tempo de cada palavra
(`audio/batepapo/NNN_nome.mp3` + `NNN_nome_timestamps.json`). Os personagens são 2D, no traço do motor
cartoon-3d do meu-bot-video (cabeça de feijão, contorno ameixa), dentro de um mundo three.js toon.

## Pastas
- `toon2.js`: o desenho dos personagens. `drawRobed(g, p, D)`, onde
  D = { pele, manto, barra, faixa, cabelo, estilo: longo|curto|careca, barba, capuz, forro, pelos } e
  p = { e: neutral|happy|surprised|angry|sad|talk|focus|tired|sleep, blink, look (-1..1), armL/armR (ângulo),
  bendL/bendR, walk, bob, lean, lanterna, cajado, pergaminho, brilho }.
- `vendor/`: three.js.
- `historias/NNN-nome/`: uma página por vídeo (index.html + main.js). O `main.js` expõe `window.DUR`,
  `window.render(t)`, uma função pura de t, e `window.READY`.

## Como fazer um vídeo novo
1. Ler o .json, agrupar em frases e achar o segundo das palavras-chave.
2. Dividir em cenas de 4 a 11 s, com uma ideia visual por cena, presas às palavras.
3. Copiar a história mais parecida para `historias/NNN-nome/`, trocar `DUR`, cenários, elenco, planos
   e eventos. Cada evento usa o segundo da palavra dele.
4. Tirar fotos e olhar antes de renderizar:
   `node ~/.local/share/meu-bot-video/fontes/lemo-opuscar/core/render/still.mjs historias/NNN-nome 1.5 6 12 … --size 1080x1920 --out historias/NNN-nome/stills`
   Conferir: rosto tapado por efeito, personagem fora do quadro, objeto na frente da câmera,
   personagem escondido atrás do outro e um cenário invadindo o outro.
5. `sh render.sh NNN-nome <áudio.mp3> <saída.mp4>`: renderiza (cerca de 20–30 s), estende o último
   quadro e põe o áudio inteiro.

## Armadilhas já vistas
- O cartão do personagem sempre encara a câmera. Para mostrar o que alguém vê, use um plano de
  ponto de vista sem ele.
- Lugares diferentes ficam distantes no mundo (x = -200, 0, 200), senão um chão invade o outro.
- Faíscas perto do rosto em close viram uma bola branca. Ponha acima da cabeça e menores.
- O vídeo pode sair alguns centésimos mais curto que o áudio. O render.sh estende o último quadro.

## Lições da revisão (001 · Criação)
- Entrada de personagem: fade no tamanho final (opacity), nunca crescer a escala a partir do zero, que parece defeito.
- Clarão: o véu fica opaco por cerca de 0,3 s e o céu troca de cor nesse meio-tempo. Se o céu mudar devagar, o clarão sai cinza.
- O que nasce na fala (plantas, objetos) tem de nascer no centro do quadro daquele plano, não fora dele.
- Bicho ou objeto tem de ser reconhecível sem som: formas características (orelhas, juba, lã), inteiro no quadro e sem ficar atrás de ninguém.
- Peixe ou objeto saltando na água: câmera baixa, com a água atrás e na frente dele, senão parece pousado no chão.
- Nada grande e sem forma clara no primeiro plano (bicho perto da câmera vira uma mancha).
- Ao trocar de plano, reposicione o que estaria atrás da cabeça dos personagens nos closes.
- O revisor independente roda depois de cada vídeo. Corrigir e pedir a reconferência dos mesmos pontos.

## Lições da revisão (002 · Adão e Eva)
- Ação essencial tem de ser vista: comer é levar à boca (p.frutaBoca) e depois mostrar a mordida. Segurar não basta.
- Entrega de objeto é de mão em mão (braços estendidos, p.fruta = 'e' para a mão esquerda), nunca um objeto voando.
- Plano de dois (personagens a 1,2 m): câmera a cerca de 6 m e fov 40. A 4,5 m alguém fica cortado.
- No close de um personagem, desloque a câmera para tirar a fatia do vizinho da borda.
- "Quem culpa quem": quem aponta e quem é apontado no mesmo quadro. Apontar para fora do quadro não se lê.
- Esconder-se: pare à vista (pegue as folhas aqui), e só então vá para trás do objeto.

## Lições da revisão (003 · Noé e 005 · Moisés)
- Nada de fusão entre dois planos do mesmo personagem: aparecem dois ao mesmo tempo. Use corte seco.
- "Dois a dois" exige pares lado a lado e iguais, sem um tapar o outro.
- Conceitos abstratos ("maldade") precisam de uma ação concreta e infantil que se leia sem som.
- Abrir o mar: a câmera alta no eixo do corredor, duas paredes simétricas com base larga e crista arredondada, e nada no primeiro plano.
- Mar se fechando: mostre o corredor vazio e os perseguidores recuando (sem mortes), e segure 0,5 a 1 s antes de cortar.
- Figurantes não ficam translúcidos (poeira ou fade na frente deles parece fantasma).
- Sem piscada nos closes de momentos-chave (encarar, apontar, erguer).
- Plano final com a família ou um grupo: todos inteiros, sem ninguém nas bordas.

## Lições da revisão (004 · José)
- Troca de roupa ou de pose: corte seco. Uma fusão de cartões deixa um fantasma por cima do rosto.
- Confetes e partículas com cores vivas. Cinza desbotado parece sujeira.
- Reverência: inclinar o corpo e baixar a cabeça, nunca afundar a figura no chão. Quem recebe a reverência fica no mesmo quadro.
- Abraço: os corpos se encostam (cartões sobrepostos, braços por cima), sem atravessar ninguém. Abrir os braços não é abraçar.
- Mostrar um objeto para alguém: estender com as duas mãos na direção da pessoa.
- Bichos grandes com pernas grossas. O protagonista fica visível e perto da câmera no momento-chave dele.
- Renderizar só quando nenhum outro render estiver rodando (`pgrep -fl video.mjs`) e conferir o MP4 com `ffmpeg -v error -i x.mp4 -f null -`.

## Lições da revisão (006 · Dez Mandamentos)
- O objeto principal da história fica nas mãos do protagonista em todos os planos. Um figurante com o mesmo objeto confunde.
- A luz divina fica atrás ou acima da pessoa, nunca um véu sobre o quadro inteiro (lava rosto e contornos).
- Lista de regras ou ideias abstratas: para cada item, um corte rápido com uma ação concreta (fruta devolvida, mãos dadas, aperto de mão), preso à palavra.
- Expressão de acordo com o texto: medo vira espanto ou reverência, não sorriso.
- Objeto erguido não tapa o rosto de quem está atrás.

## Lições da revisão (007 · Jericó)
- Nunca fazer pisca-pisca: passagem de tempo com luz mudando de forma contínua, e nunca mais de ~3 trocas de brilho da tela por segundo (segurança para quem é sensível a flashes).
- Em passagem de tempo, o sujeito (a fila, a pessoa) aparece em todos os quadros e avança sem pular.
- Poeira e fumaça vêm depois da ação principal, que fica visível por pelo menos 2,5 a 3 s. Depois baixa e some, mostrando o resultado.
- "Gigante" exige escala: uma pessoa pequena ao lado do objeto grande.

## Lições da revisão (008 · Gideão)
- Redução de grupo: alguém precisa ser visto saindo, e o grupo fica menor de forma clara, não só alguns sumindo.
- Objeto "escondido" (tocha no jarro) se mostra escondido: só o brilho escapando.
- Ação-chave instantânea (quebrar, estourar): 3 a 5 quadros da ação em si, em close, não um corte do antes para o depois.
- Pânico e confusão: olhos arregalados, boca aberta, gente girando ou se esbarrando. Braços abertos com cara neutra parecem cumprimento.
- Quem recebe um chamado olha para quem chama, que fica perto, grande e sem obstáculo na frente.
- "Vitória": o vencedor comemora em primeiro plano. Plano geral com figuras minúsculas não passa a ideia.

## Lições da revisão (009 · Davi e Golias)
- Escala relativa: personagens que se comparam ficam na mesma profundidade. Perspectiva com um na frente e outro atrás desfaz o "gigante".
- Queda: apoiada no chão, com sombra de contato, com um quique ou curva leve. Nunca uma tábua rígida nem um corpo flutuando sobre a margem.
- Bronca ou relação familiar: plano fechado dos dois, expressão clara ('angry') e a mesma roupa da apresentação.
- Bichos que aparecem rápido ficam inteiros no quadro por pelo menos 1 s.
- Antes de um disparo ou arremesso, o corpo se prepara (balanço, giro crescendo). Braço parado com só o objeto se mexendo parece quadro congelado.
- O escurecimento final só termina depois do fim da última palavra do áudio.

## Lições da revisão (010 · Salomão)
- O render.sh agora acrescenta 0,8 s de respiro no fim, com imagem parada e silêncio. Se houver escurecimento final, ele cabe nesse respiro.
- Recusar algo se mostra enquanto o algo está na tela: balançar a cabeça e afastar com a mão. Pedir uma coisa abstrata (sabedoria) exige um símbolo visível (brilho, pergaminho).
- Reação de choque em plano médio: em plano geral os rostos ficam com 10% da altura e não se leem no celular.
- Quem renuncia precisa estar com o que renuncia (o bebê nos braços da mãe até a súplica).
- Plano que começa com alguém entrando: a pessoa já entra inteira ou o corte espera.
- "Aparecem dois": os dois no quadro desde a palavra.

## Lições da revisão (011 · Elias)
- Enumeração do que acontece ("queima a oferta, a lenha, as pedras, a água"): cada item muda de forma visível na sua palavra. Mudar de cor não basta: some, vira cinza ou evapora com vapor.
- Desafio ou ordem que envolve o céu: o personagem aponta para cima, ou há um corte para o céu.
- O lugar citado pelo nome (monte, rio, cidade) aparece de forma reconhecível na palavra.
- Reverência coletiva: o grupo se curva ou se ajoelha. Boca aberta é espanto, não reverência.
- Nenhum plano com menos de 0,8 s: planos muito curtos entre dois cortes parecem um piscar.

## Lições da revisão (012 · Naamã)
- Repetição contada pela narração ("uma, duas… sete"): mostre o número todo de vezes, num ritmo crescente, sem tempo morto entre elas.
- O que está "escondido" começa escondido e é revelado num gesto (tirar a armadura, levantar a manga).
- Convencer alguém: um plano a dois com quem convence inteiro, gesticulando, e quem é convencido reagindo (assentindo).
- O plano final de emoção (gratidão, alegria) segura o rosto em plano médio antes de abrir. Recuar até os rostos sumirem apaga a emoção.

## Lições da revisão (013 · Fornalha, reprovado na 1ª passada)
- Figura divina ou angélica que precisa ser vista como PESSOA: uma silhueta de corpo inteiro feita de luz (túnica, braços, cabeça), sem rosto, do tamanho dos outros e com contraste contra o fundo. Um brilho difuso não se lê.
- Não use outras luzes fortes (sol com raios) na mesma história antes da figura de luz, para não confundir.
- "Ajoelhar" e "adorar": a multidão se curva bem fundo e de forma clara na palavra.
- Fúria: 'angry' com rosto avermelhado. Olhos fechados ">< " com braços erguidos parecem riso.
- Entrar e sair de um lugar (fornalha, cova, barco) é visto acontecendo: um corte seco do antes para o depois não basta.
- Personagem que entra num lugar perigoso (fogo, água) nunca fica transparente: parece que está se desfazendo. Ele sai de vista andando, opaco.

## Lições da revisão (014 · Cova dos leões)
- Hábito ou frequência ("três vezes por dia"): cortes curtos com a luz do dia mudando de forma suave entre eles.
- Espiar e denunciar: planos separados (quem espia e aponta, depois o alvo maior). Colocar os dois no mesmo quadro em profundidade confunde a escala.
- "Tentou dar um jeito": um gesto de argumentar (mãos abertas, mostrando o documento) e o outro lado recusando. Só chorar não mostra a tentativa.
- A figura de luz fica limpa: nenhum objeto ou animal sobreposto a ela.
- O plano de abertura chega ao protagonista até a primeira menção do nome.

## Lições da revisão (015 · Jonas)
- Continuidade de figurino: quem tirou a coroa ou mudou de roupa continua assim nos planos seguintes.
- Mudança de clima na palavra ("acalma"): a transição começa na palavra, não 1 s depois.
- O tom do fim segue a narração e o texto bíblico. Se a fala é reflexiva, a expressão é pensativa, não gargalhada.
- Passagem de dias num lugar fechado: luz subindo e descendo devagar (ciclo ≥1,5 s) e o personagem mudando de posição a cada ciclo.

## Lições da revisão (016 · Nascimento)
- Correr ou ir até: os personagens se movem (ciclo de passo, bob, inclinação), atravessando o quadro de lado ou em diagonal. Câmera deslizando com o grupo parado não é correr.
- Adoração: quem adora se ajoelha diante de quem é adorado, e todos os personagens centrais aparecem no quadro.
- À noite, animais e roupas mantêm a cor reconhecível: use uma luz quente de lampião e não deixe a luz azul tingir tudo.
- Bichos 3D não atravessam rostos: deixe distância entre eles e os cartões dos personagens.
- Pose de joelhos: use `p.ajoelhado` de motor/toon2.js (a versão de 020-batismo): o tronco fica ereto e só ~25% mais baixo, a túnica cai reta e estreita até o chão, os joelhos marcam a barra e as solas aparecem atrás, com as mãos em oração. A versão antiga, com um oval largo no chão, lia como "sentado de pernas cruzadas".

## Lições da revisão (017 · Batismo)
- Personagens fora da cena continuam no mundo 3D. Confira se nenhum "vaza" no canto do quadro, por exemplo uma cabeça atrás de uma nuvem.
- Recusa humilde: mão no peito, cabeça baixa, apontar para si. Braço esticado apontando para o outro parece ordem.
- Batismo: mão nas costas, a pessoa se inclina para trás até a água e depois sobe. Só o respingo não se lê.
- O primeiro quadro do vídeo também é conferido (bordas).
- O motor/toon2.js agora é a cópia mais completa (de 020-batismo). Partir dele, e não das cópias das histórias antigas.

## Lições da revisão (018 · Sermão do Monte)
- Em listas de ensinamentos, cada ilustração lê como ESSA ideia e não como uma vizinha: "fome de justiça" é fazer justiça, não repartir pão. "Não julgar" é baixar o dedo apontado.
- Esconder uma luz: um cesto opaco e escuro que tape tudo. Trama e brilho parecem abajur.
- Ensinar uma oração: plano médio de quem ensina, com mãos postas, e os outros imitando o gesto. Num plano aberto o mestre some.
- Objetos de construção não flutuam: alguém coloca, ou o corte já mostra assentado.
- Perseguição para todas as idades: zombaria e dedo em riste, nunca nada erguido sobre uma criança.
- Braço em gesto amplo tem limite de ângulo e comprimento (fica borrachudo) e não sai do quadro.

## Lições da revisão (019 · Tempestade)
- Durante perigo e pânico, ninguém sorri: confira a expressão de TODOS os figurantes, não só a do protagonista.
- Ação física citada ("sacodem ele") exige contato visível: mãos no ombro e uma oscilação.
- Nunca girar o cartão para deitar ou levantar alguém à vista (parece uma tábua). Use corte: deitado, depois sentado, depois em pé.
- Céu que muda: nuvens saem do quadro ou somem inteiras. Manchas translúcidas sobrepostas parecem fantasmas. Lua e sol já aparecem acesos no início do plano.
- "Em vez de X": a expressão mostra o oposto de X (o texto contradiz o esperado).

## Lições da revisão (020 · Andando sobre a água)
- Milagre de movimento (andar sobre a água): quem anda ocupa ≥25% da altura e o contato fica visível (anéis a cada passo).
- Convite ("vem") e momentos de diálogo: close ou plano médio de quem fala, nunca plano aberto.
- Vento forte: spray e ondas que se mexem de lado. Bolinhas soltas no céu parecem defeito.
- Perigo: tire a segurança do enquadramento (o barco não fica colado em quem está afundando).
- Peças de cenário (remo, casco) não ocupam a frente da lente nem metade da tela.

## Lições da revisão (021 · Bom samaritano)
- Personagens "tipo" (sacerdote, levita, soldado, rei) precisam de figurino que se reconheça na hora e aparecem perto o bastante para isso.
- "Passar pelo outro lado": um desvio em arco largo, olhando para o lado oposto, em plano próximo.
- Colocar alguém num animal ou num lugar: mostre ~1 s da ajuda (mãos, subida). Não corte direto para o resultado.
- Plano de lugar (hospedaria, cidade): ≤1,5 s ou com push-in até os personagens.
- Pose agachada de pernas abertas quebra o desenho (parece afundar). Use em pé ou `p.ajoelhado`.

## Lições da revisão (022 · Lázaro)
- Doente: olhos fechados ou cansados e testa suada. Olhos "+" ou "x" são o código de desenho animado para morto, e isso é proibido para quem ainda está vivo ou volta à vida.
- Volta à vida e milagres de saída (túmulo, cova): a pessoa sai para a LUZ, com cor normal e sorrindo, grande no quadro. Escuro e acinzentado parecem fantasma.
- Objetos que se movem (pedra rolando) ficam inteiros num plano aberto durante o movimento.
- Abraço em grupo: quem é central na história (Jesus) aparece inteiro, não escondido atrás de ninguém.

## Construção em paralelo
- Vários construtores podem trabalhar ao mesmo tempo. O render.sh tem uma trava (/tmp/render-videos-biblia.lock): só um render roda por vez e os outros esperam sozinhos. Para fotos com still.mjs, nenhuma trava é necessária.

## Lições da revisão (023 · Crucificação e 024 · Pentecostes)
- Temas sensíveis (crucificação): cruzes em silhueta distante, morte sugerida pela escuridão e pela luz que se recolhe. O revisor confere quadro a quadro. Esse jeito funcionou e é o padrão.
- "Multidão" significa ≥8–10 figuras num plano aberto antes dos closes. 2 ou 3 pessoas não se leem como multidão.
- Eventos de passagem (prisão, enterro): ~1 s da ação acontecendo antes do corte para o resultado.
- Subir em algo (caixote, pedra): corte para já em cima, ou pulo com os pés acima da tampa. Nunca atravessar.
- Grupo que entra no plano começa dentro do quadro e inteiro (nada de meia figura entrando pela borda).

## Lições da revisão (027 · Traição de Judas)
- Fala com emoção NÃO alterna a expressão inteira (`talk`↔`sad` faz as sobrancelhas piscarem no close). Use uma expressão combinada (`falaTriste`) em que só a boca anima e os olhos e as sobrancelhas ficam fixos.
- Plano a dois à mesa: os dois rostos inteiros e longe das bordas, o protagonista do mesmo tamanho ou maior, e os objetos da mesa ocupando no máximo ~15% da parte de baixo. Confira o ÚLTIMO quadro de cada avanço de câmera.
- Fingimento precisa de um sinal visível: olhar de lado, sorriso torto de boca fechada que logo cai. O `happy` de olhos fechados sempre parece alegria sincera.
- Sala interna sem teto deixa o céu escuro aparecer quando a câmera olha alto: ponha um teto ou baixe a mira.
- "Muitas moedas" = pilha de várias moedas pequenas, não 3 discos grandes. O brilho fica atrás da mão e pequeno (não pode lavar o braço).

## Lições da revisão (028 · Domingo de Ramos)
- Multidão: enquadre o protagonista PRIMEIRO. Calcule o centro da câmera pela posição dele em cada instante (ex.: `xEstrada(t)`), não por um X0 fixo, e não ponha ninguém da fileira da frente entre ele e a lente.
- Cartão perto de cenário: com 1,6 m de largura, cada pessoa precisa ficar a ≥0,9 m da face de uma caixa (casa, muro), senão o cartão entra na parede.
- Pano ou objeto lançado não pode parecer uma placa: ondule e dobre durante o voo, e comece a trajetória abaixo do rosto de quem lança.
- Mãe e filhote (jumenta e jumentinho) ficam na MESMA profundidade, senão a perspectiva apaga a diferença de tamanho.
- O verbo principal da frase precisa aparecer ("cortando ramos" = contato com a árvore e o ramo se soltando, não alguém só segurando um ramo).
- "Sereno" de olhos fechados por muito tempo parece sono: use olhos semiabertos.

## Lições da revisão (026 · Abraão e Isaque)
- Uma pose certa no código não garante a leitura: ajoelhado de frente, ao lado de alguém de pé, ainda parece sentado. Para abraçar uma criança, prefira o adulto em pé, inclinado e com os dois braços em volta dela.
- Noite também é chão e fundo escuros, não só o céu. Tinja os materiais do cenário pelo ambiente (kNoite) e deixe a cor dos cartões como está.
- Formas grandes de cenário (monte) e figuras de luz (anjo) também passam pelo teste "lê sem som": silhueta inconfundível, anjo do tamanho dos humanos e nada encostando nele.
- O tom da expressão segue o peso da frase: nada de gargalhada em ordem difícil ou triste.
- Substituição ("no lugar de"): mostre ~1 s da troca (levar o carneiro ao altar) antes do resultado.

## Histórias sem mp3 do site
Quando o Bíblia Ouvida não tem o áudio de uma história, ele é narrado em `../narrador/` (voz Santa, Kokoro local):
`sh ../narrador/narrar.sh NNN` gera `audio/batepapo/NNN_slug.mp3` + `_timestamps.json` no formato de sempre. As regras de voz e
de texto ficam no `../narrador/LEIA-ME.md`.

## Lições da revisão (029 · Última Ceia)
- Personagem "à mesa" precisa ter o tampo ENTRE a câmera e ele, com mãos e objetos sobre a mesa e as pernas escondidas. Se a câmera filma pelo lado de fora da fileira, todos parecem estar em pé.
- Gesto central (partir, erguer, entregar) ganha um close de ~1 s em que a transformação acontece aos poucos (ease). Objeto pequeno em plano médio não se lê.
- Mesa comprida de frente: recue e feche o fov até a fileira da frente caber inteira. O protagonista na cabeceira deve ocupar ≥12% da largura do quadro.
- IK: com o alvo perto do corpo, o cotovelo fica ABAIXO do ombro. Cotovelo em "^" parece braço quebrado.
- Corte de close para close quase igual dá um tranco (jump cut). Mude o ângulo ou o tamanho de forma clara.
- "Seguir alguém" = ir ATRÁS, olhando para a pessoa, não andar ao lado dela.

## Lições da revisão (030 · Getsêmani)
- Calcule se o protagonista cabe no quadro: a meia-largura visível é ≈ dist × tan(fov/2) × 0,5625. O cartão inteiro (1,6 m) de quem é central precisa caber, inclusive no ÚLTIMO quadro dos planos em que a câmera anda. Câmera que segue alguém anda na mesma velocidade que ele.
- Qualquer `fala(…, A, B)` em que A e B têm olhos diferentes faz piscar, inclusive `talk`↔`sereno` (olhos fechados). Cada expressão de estado (sereno, sono, angústia) precisa de uma versão `fala*` com os olhos fixos.
- Posturas no chão (prostrado, ajoelhado) pedem ângulo de cima e ~0,5 s de descida. Vistas de frente, na altura dos olhos, viram "sentado".
- Luz aditiva (facho, glow) não pode cair sobre a folhagem, porque vira neblina verde. Ponha a luz contra o céu.
- Diálogo longo em plano aberto de pessoas em fila parece foto posada. Corte para um plano médio em ~2–3 s.

## Lições da revisão (031 · Emaús)
- **CHECKLIST OBRIGATÓRIO ANTES DO RENDER (é a 3ª vez que acontece):** passe por TODA chamada `fala(t,a,b,A,B)` e confirme que A e B têm os MESMOS olhos e sobrancelhas. Exemplos que já falharam: talk↔sad, talk↔sereno e falaSurpreso↔alegre. Na dúvida, use a expressão fixa (sem fala) e deixe só a boca animar.
- Mesa: o protagonista não fica atrás nem menor que os outros. Arrume os assentos a partir da câmera, com o tampo na frente e as cabeças na mesma faixa de altura.
- Mantenha a ordem esquerda→direita dos personagens em toda a sequência (sem trocar de lado entre planos). Gesto de fala aponta para quem ouve (PALMA_D/PALMA_E conforme o lado), nunca para o vazio.
- Personagem que some na luz: halo desenhado no cartão translúcido vira um domo de borda dura. Use só o glow() separado.
- "Não reconhecer alguém" exige ver as duas partes no mesmo quadro: quem não reconhece, com olhar vazio, e quem não é reconhecido.
- (030) Mãos no chão de quem está ajoelhado: o ik do cartão não alcança. Use `p.maosChao` (está em 033-getsemani/toon2.js), com as mangas retas até as palmas espalmadas à frente dos joelhos. Antes de copiar, veja qual é a cópia mais recente do toon2.js.
- (031) Dois planos seguidos da mesma posição de câmera viram UM movimento contínuo, sem corte.
- (031) Mesa: normalize o tamanho do protagonista pela distância até a câmera (veja `jesusIgual()` em 034-emaus/main.js). A escala do cartão volta a 1 a cada quadro.

## Lições da revisão (032 · Pedro nega Jesus)
- Quem a frase nomeia (o seguido, o acusado, quem é procurado) precisa estar INTEIRO no quadro em todos os quadros do plano, inclusive nos planos abertos de passagem de tempo. Faça a conta da lição 030 para ESSA pessoa, não para o centro da cena.
- A boca das variantes `fala*` precisa ter o tom da expressão: medo e tristeza nunca falam com a boca sorridente do `talk` (use boca oval ou de cantos para baixo, que só abre e fecha). `surprised` parece alegria. Para choque ou culpa, use os olhos de `medo` com a boca em "O".
- Gesto com `ik` se confere no quadro contra o alvo real: mão na boca chega à boca, mão do guarda chega ao pulso. Braço erguido atrás da cabeça parece aceno ou coçar. Corda cai em curva, nunca reta, senão vira bastão.

## toon2.js do motor atualizado (2026-12-11, corrigido)
- `motor/toon2.js` = cópia de 038-jesus-aparece. Tem: as falas `fala*` com olhos fixos e a boca `falaN`, `choque`, `chora`, `calmo`, `alegre`, `serenoSorri`, `sopra`, `maoBoca`, `maoAlheia`, `palmas`, `marcas`, `lado`, `dedo`, `cruza`, `maosAtadas` e `drawGalo`. A versão antiga está em `toon2.js.bak-020`.
- O que ainda fica só em outras cópias (junte na SUA cópia, se precisar):
  - `maosChao`, `radiante`, `rostoChao` e `ajoelhado` contínuo (0..1): 036-transfiguracao (o `maosChao` também está em 033-getsemani).
  - `algemas`, `atadoCor`, `capa`/`capaK`: 037-prisao-pedro.
  - `prata` (moedas): 030-traicao-judas. `festa`, `ramoR`/`ramoL`, `pano`: 031-domingo-ramos. `lenha`, `machado`, `palma`: 029-abraao-isaque.
- Comece novas histórias por este arquivo.

## Lições da revisão (034 · Prisão de Pedro)
- O protagonista é o último a ser bloqueado. Quando alguém entra ou chega (porta, entrada, final), confira no ÚLTIMO quadro que nenhum cartão fica entre a lente e ele. Coadjuvante nunca fica no eixo câmera→porta.
- Mudança de postura (sentar→levantar, parado→correr) precisa de uma pose de transição na tela: anime `y`, `lean` e braços com ease. "Correr" = braços alternando, tronco inclinado e personagem atravessando o quadro. Mãos na cintura parecem alguém parado.
- O plano geral só situa. O acontecimento (luz, milagre, o verbo da frase) vai num plano próximo em que o protagonista ocupa ≥40% da altura. Corte o plano geral ANTES do acontecimento.
- "Some dali" = sai de vista de verdade (escurece, porta fecha). Parado no vão da porta não conta.

## Lições da revisão (035 · Jesus aparece aos discípulos)
- Clímax emocional pede expressão forte e inequívoca. Pálpebra a meio (`semi`) com lágrima parece deboche. Para adoração ou choro de alegria, use `chora`/`falaChora` ou `serenoSorri`. Quem cai de joelhos aparece descendo (~0,5 s), com os pés escondidos sob a barra.
- Mesa filmada no eixo comprido: confira os dois da frente de cada fileira. Se os pés aparecem, eles parecem em pé. Corte o quadro na altura do tampo ou recue as primeiras cadeiras. O personagem nomeado na cena fica no lugar mais visível.
- Objeto que a mão solta precisa de destino físico: encostado, no chão ou em outra mão. Procure objetos parados no ar no último quadro de cada plano.

## Lições da revisão (036 · Etíope e Filipe)
- Verbo de movimento se confere quadro a quadro, sem som. "Correr" = braços balançando em oposição (armL/armR ±0,8, bend −1,1, lean 12) e o personagem ATRAVESSANDO o quadro, com câmera fixa ou mais lenta que ele. "Descer" e "batizar" mostram o contato e a transição, nunca o sumiço total (submerso por inteiro parece afogamento).
- Veículo em close (carruagem, barco) segue a regra da mesa: a lateral e as rodas ocupam no máximo ~15% da parte de baixo. Feche o fov e suba o alvo, em vez de chegar mais perto.
- Animal novo passa pelo teste da silhueta antes do render. Cavalo: pescoço grosso e curto, cabeça comprida inclinada para baixo, crina contínua. Pescoço fino e cabeça redonda viram camelo ou lhama.

## Lições da revisão (038 · Pedro e Cornélio — reprovado pelo batismo)
- **IMERSÃO (batismo, água, buraco): é a 2ª reprovação.** Limite o mergulho NO CÓDIGO (por exemplo, `y = base - 0.40*des`, `lean ≤ 24`) para os olhos ficarem SEMPRE acima da linha da água, e tire foto do quadro mais fundo. A mão de quem batiza fica nas costas durante todo o movimento.
- Ação repetida curta ("três vezes", bater, acenar) precisa de amplitude de pelo menos ~1/4 da altura do quadro. Se a frase é curta, aproxime a câmera em vez de acelerar.
- "Se jogar aos pés" e outras reverências: cabeça perto dos pés do outro, descida rápida (~0,3 s) e câmera de cima. Gesto de "não" com a palma à frente do peito, nunca acima do ombro (parece aceno).

## Lições da revisão (033 · Transfiguração — reprovado na 1ª versão) [restaurado]
- O momento-título (brilho, milagre, transformação) ganha um plano próprio em que o protagonista ocupa ≥40% da altura, já na palavra. A luz é QUENTE e só esquenta a pele e a roupa; cabelo, barba e contorno ficam sem véu branco. Meça o brilho médio do quadro: precisa subir de forma visível e ficar ≤215.
- O verbo da frase acontece na tela, nunca na troca de plano. "Cair", "desabar", "levantar" e "aparecer" começam no estado anterior e mostram ~0,5 s da mudança. É PROIBIDO trocar de pose por limiar (`k > 0.5`).
- Quem aparece ou é nomeado fica visível e fora da sombra dos outros. Fatia de personagem na borda é pior que tirá-lo do quadro.
- Objeto que surge (tenda, altar) cresce do chão com ease, sem fade translúcido.
- `window.DUR` cobre o áudio inteiro. Não deixe o fim congelado.

## Lições da revisão (037 · Samuel — reprovado na 1ª versão)
- Toda mudança de estado (deitado→sentado→de pé→correndo) é animada DENTRO do plano que cobre a palavra. Corte para "já sentado" ou "já correndo" é tão proibido quanto trocar por limiar. Vale também para a troca de pose em ciclo (`Math.floor(t/x)%2 ? A : B`): interpole.
- Corrida e travessia só com câmera FIXA. Se a câmera usa o mesmo x(t) do personagem, ele fica parado no quadro. Defina a câmera pelo ponto médio do trajeto: ele precisa cruzar ≥1/3 da largura. Correr de olhos fechados (`happy`) parece dança.
- Gestos perto da cabeça (mão na orelha, dedo erguido) se conferem no quadro. O alvo do ik vai ao lado da orelha ou à frente do queixo, com o cotovelo abaixo do ombro, e nunca soma `aceno` (vira tchau ou coceira).
- "Crescer" com a câmera acompanhando parece "chegar mais perto". Use câmera fixa com uma referência (coluna, porta) na mesma profundidade.

## Lições da revisão (039 · Filipe e Simão — reprovado na 1ª versão)
- Faça a CONTA da largura para cada pessoa nomeada, no primeiro E no último quadro do plano: meia-largura ≈ dist × tan(fov/2) × 0,5625. Comentário dizendo "já inteiro" não é verificação.
- Quando o cartão inclina (`lean`), o ponto de contato também gira (mesmo ângulo, pivô no pé (300,1000)) antes do `paraCartao`: costas no batismo, cabeça na imposição de mãos. A inclinação vai EM DIREÇÃO a quem segura.
- Efeitos (faíscas, fumaça, pombo, luz) nascem da mão de quem faz o gesto, via `doCartao` no mesmo ponto do `ik`, nunca de uma coordenada fixa do cenário. Gesto de "magia" fica na altura do ombro, longe da cabeça.
- `contorno` em malha escalada (scale 11×7×5) vira uma faixa preta grossa. Crie a geometria já no tamanho real.
- Firmeza ("corta firme") pede expressão com sobrancelhas baixas FIXAS (`firme`/`falaFirme`). O `focus` sem sobrancelhas sai neutro.

## AUTO-REVISÃO OBRIGATÓRIA ANTES DO RENDER (desde 039)
Antes de rodar o render.sh, o construtor confere sozinho, como faria o revisor:
(a) Para cada pessoa nomeada: meia-largura = dist×tan(fov/2)×0,5625, conferida no 1º e no último quadro do plano. Ninguém nomeado fica cortado ou bloqueado.
(b) Em cada fala(t,a,b,A,B), A e B têm os mesmos olhos e sobrancelhas. Medo, tristeza e firmeza usam a boca falaN. Tire fotos a cada 0,1 s em ≥2 falas.
(c) Todo verbo de mudança é animado dentro do plano, sem corte para o estado final, troca por limiar ou troca em ciclo.
(d) Correr e atravessar: câmera fixa, e o personagem cruza ≥1/3 da largura.
(e) Gesto perto da cabeça com cotovelo baixo e sem aceno. Cartão inclinado gira o ponto de contato junto.
(f) No momento-título, o personagem ocupa ≥40% da altura, sem ~45% de chão vazio.
(g) window.DUR cobre o áudio. Na imersão, os olhos ficam acima da água no quadro mais fundo.
Entregue o resultado de (a)–(g) junto com a tabela.

## Lições da revisão (040 · Bom Pastor)
- Trajeto perto de cenário fechado (muro, aprisco, casa): verifique NO CÓDIGO, ponto a ponto, que o caminho inteiro (pessoa e cada animal da fila) fica a mais de raio + 0,6 m. Conferir só o ponto final não basta.
- Figura do fundo atrás de um grupo, com câmera alta: os pés dela caem na linha das costas do grupo e ela parece estar EM CIMA (predador = bote). Abaixe a câmera (y 1,2–1,4) ou separe as figuras na horizontal.
- Filhote: na mesma profundidade do adulto, com escala ≤0,6, atrás do plano do cartão para a mão ficar por cima. Pose de braços simétrica e aberta vista de frente vira "mão na cintura": confira se as palmas aparecem.

## Lições da revisão (041 · Pedro pastor)
- Plano de dois sentados numa roda: com fov 36–37 e distância abaixo de 4 m, quem fica a ±0,42 m do centro sempre corta. A meia-largura no ÚLTIMO quadro precisa ser ≥ |x da pessoa| + 0,45. Corrija a função padrão (`dois()`), não plano por plano.
- Laje ou caixa de cenário com `contorno` mostra as arestas de trás como linhas pretas soltas. Chão (rampa, estrada, plataforma) vai SEM contorno e com a borda enterrada.
- "Futuro" ou "velhice" de quem já é grisalho na série pede mais que a cor: postura curvada, cajado e um match cut do rosto jovem para o velho. A expressão acompanha a frase ("não queria" = triste).

## Lições da revisão (043 · Saulo — reprovado na 1ª versão)
- Partícula que nasce do rosto (escamas, lágrimas, sopro): fica ~0,3 s presa ao ponto de origem, depois se afasta PARA FORA do rosto antes de cair. Nunca atravessa nariz, bigode ou boca. Confira a 10 fps.
- Objeto usado num gesto (jarro, pão, rolo) existe na cena ANTES do gesto (no chão ou na mão), e o gesto começa por pegá-lo. Antes de inclinar, ele sobe acima da cabeça do outro e não encosta no rosto. Comer = pão visível na frente da boca.
- Contagem por ciclos (dias, vezes): N ciclos completos e iguais, cada um com um marcador (o sol cruza a janela inteira, uma postura nova). Comece na transição. Ambiente com pouca amplitude, contraste só na janela ou no céu.
- Cego de olhos abertos não pode ter olhar normal: use pupila pequena, apagada e desfocada.

## Auditoria automática de enquadramento (desde 044 · diáconos)
- 047-diaconos/main.js tem uma função `AUDIT`. A cada 1/30 s ela confere, para cada pessoa nomeada no plano: cartão inteiro no quadro, topo da cabeça dentro e ninguém na frente do rosto. Na primeira passada ela achou 185 quadros com problema, que as fotos não tinham mostrado. COPIE e use em toda história nova antes do render.
- Halo ou brilho semitransparente desenhado no cartão apaga o cartão vizinho. Use sempre brilho 3D separado.

## Lições da revisão (044 · Sete diáconos — reprovado na 1ª versão)
- Escolher dentro de um grupo ("escolham sete", "separou", "chamou"): cada escolhido sai ≥1,5 m do grupo, num plano em que ocupa ≥25% da altura, com ~0,2 s entre um e outro. Passo pequeno visto de longe não se lê.
- Contorno no canvas: depois de save/clip/restore com traços internos, REFAÇA o caminho antes do stroke() final, senão o contorno sai na última linha desenhada. Confira cada adereço novo num recorte em resolução cheia.
- A AUDIT também verifica TAMANHO: ≥40% da altura no momento-título e ≥25% em qualquer plano onde o verbo acontece. Ela também acusa olhos fechados contínuos por mais de ~2 s fora de oração ou sono.

## Lições da revisão (046 · João 14)
- `passo()` exige deslocamento real, ≥0,8 m/s com f 6,5. Abaixo disso o personagem parece andar no lugar. Inclua na AUDIT: passo ativo com |Δx/Δt| < 0,5 é ERRO.
- "Levantar" ou "no chão" visto de frente: comece com `ajoelhado` (não `sentado`), use câmera 3/4 alta e mostre a cabeça subindo ≥15% da altura. Sentado de frente, sem tampo na frente, parece em pé (é a 3ª vez).
- Gesto-ícone sentado (mão no peito, apontar): o alvo fica acima do tampo e fora da barba, com a mão em ≥4% da altura. A luz divina nunca coincide com uma fonte prática (lamparina, janela).
- Brilho no peito: glow 3D separado. Pintar no cartão deixa a figura translúcida (já é a 2ª vez).

## Lições da revisão (042 · Zaqueu)
- Gesto de entrega (dar, devolver, receber) se confere pela mão de QUEM RECEBE: palma aberta e visível, com o objeto pousando nela. A AUDIT de ≥25% vale também para quem recebe. Limite declarado não substitui correção.
- Continuidade entre planos do mesmo lugar: quem estava em cena continua renderizado se a câmera cobre aquela posição. Use uma função de elenco por lugar (por exemplo `elencoArvore(t)`), chamada em todos os planos dali.
- Mão no ombro, braço ou costas de alguém: o cartão de quem toca fica ≥0,04 m À FRENTE do de quem é tocado, e o alvo vai abaixo da linha da barba.

## Lições da revisão (047 · Mulher unge Jesus — reprovado na 1ª versão)
- **Cena de carinho com personagem feminina (beijo, unção, abraço):** proibido usar expressão com bico, sobrancelha assimétrica ou olhar de canto (`sopra`, `corajoso`, `calmo` com cílios). Use olhos fechados ou semiabertos e boca fechada. O rosto aponta para o objeto do gesto (pés, mãos), nunca para a lente.
- Verbo "aos pés" (ajoelhar, lavar, beijar, ungir): câmera alta em 3/4. A cabeça ou as mãos chegam a ≤60 px dos pés e os pés ocupam ≥4% da altura. Ajoelhada AO LADO de alguém sentado, vista de frente, ela parece "mais baixa", não "aos pés".
- Planos de lado à mesa: mire na altura das cabeças. Se mais de 45% do quadro é parede ou chão vazio, feche o fov e abaixe a mira. Na AUDIT, cabeça do protagonista abaixo de 60% da altura = ERRO.

## Lições da revisão (045 · Pedras vivas — reprovado na 1ª versão)
- Objeto de cenário com o qual alguém interage (pedra, rocha, tronco): o z do cartão fica À FRENTE da face real do objeto (centro + profundidade/2 + 0,15). No tropeço, o pé para encostado na face. Na AUDIT, cartão dentro da caixa de um objeto = ERRO.
- Brilho, facho ou nuvem perto de um personagem nomeado: o efeito fica ATRÁS do cartão e nunca sobre a cabeça (`brilhoPeito`, `brilho:`, base do `luzCeu`). É a 3ª vez. Na AUDIT, se o rosto do foco clarear mais de 25% = ERRO.
- Ensino com metáfora: o objeto-chave do verbo (porta que acende, altar, pedra do tropeço) aparece desobstruído e com ≥10% da altura na palavra.

## Script de auditoria (motor/audit.mjs)
- `motor/audit.mjs` é o executor da AUDIT (cópia do audit50.mjs). Ele roda `window.AUDIT(t)` a 30 fps e aplica as regras: cortado ou bloqueado, altura mínima, cabeça abaixo de 60%, olhos fechados por mais de 2 s. Use-o em toda história e acrescente regras novas NELE, não só no scratchpad.

## Lições da revisão (049 · Ascensão — reprovado na 1ª versão)
- "Sumir" ou "ser coberto" é estado FINAL: depois que a nuvem ou a luz cobre o personagem, ele nunca reaparece porque a cobertura se afastou antes. Esconda o cartão quando a cobertura fecha e mova ou apague junto todo efeito preso a ele (glow). Confira a 10 fps até o fim do plano.
- Subida e descida se medem em relação ao QUADRO. Se a câmera segue o personagem a mais de ~40%, "subir" vira "o mundo afundar". O personagem precisa se deslocar ≥20% da altura no plano-título, com sombra de contato no chão que encolhe na decolagem.
- Passagem de tempo e aparições sem piscar e sem fade translúcido: o brilho médio varia no máximo ~30 por 0,5 s. Ser de luz surge pelo brilho e pela escala, e a cor final segue o texto ("de branco" = branco-frio, não dourado).

## Lições da revisão (048 · Pães e peixes — reprovado na 1ª versão)
- Milagre de multiplicação ou transformação: o OBJETO ganha um close de ~1 s, com ≥10% da altura, e o crescimento é visível (ease de 0,5 s, luz atrás). A AUDIT confere o tamanho do objeto no momento-título, não só o das pessoas.
- Objeto erguido acima de alguém (coroa, jarro, ramo) nunca termina sobre a cabeça de quem segura. O trajeto fica fora da faixa do rosto e aponta para o destinatário.
- Ordem a uma multidão ("sentem", "levantem"): mostre a reação num contraplano em que os da frente ocupam ≥20%. Faixa distante atrás do protagonista não se lê.

## Lições da revisão (050 · Paulo e Silas)
- Gesto atrás de obstáculo não existe (mãos postas atrás do tronco, da mesa ou da trave). Na AUDIT, as mãos do gesto do verbo precisam aparecer acima de qualquer caixa entre a câmera e o personagem.
- Clímax com duas ações (gritar e soltar a espada): cada ação ganha seu próprio plano próximo, com ≥25% da altura e ~0,8 s. O plano aberto serve só para situar.
- "Efeito nunca sobre o rosto" vale também para fumaça, poeira e pedrinhas. Na AUDIT, partícula dentro da caixa do rosto de um nomeado = ERRO.

## Lições da revisão (051 · Primeiros discípulos — reprovado na 1ª versão)
- Todo efeito preso ao rosto (lágrima, sopro, mão no ombro) usa o rosto REAL da pose, já com o deslocamento de `ajoelhado`/`sentado` e a rotação do `lean`. Use uma função única `rostoCartao(k)` para todos. Na AUDIT, partícula acima do topo da cabeça = ERRO.
- Verbo de destruição ou transformação de objeto (rasgar, quebrar, encher): plano próprio, com o objeto centrado ocupando ≥25%, e mudança de silhueta visível (buraco, abertura, pedaços). Objetos em voo (peixes) mantêm a orientação natural (±30°).
- Frase que nomeia "os dois" (barcos, grupos): os dois aparecem INTEIROS. Gesto de apontar mira o alvo nomeado e passa longe de quem está no caminho.

## Lições da revisão (052 · Bartimeu)
- **Pose no chão sem ângulo de cima não existe (5ª vez).** Se o plano não pode ser 3/4 alto, com o chão visível em volta da barra, NÃO use ajoelhar nem sentar: use de pé e inclinado. Na AUDIT: `ajoelhado > 0.5` com câmera `y − alvo.y < 1,2` = ERRO.
- Quem a frase cita ("passa com X", "alguém fala") entra no `_foco`, mesmo que o plano seja de outra pessoa.
- Verbo de quem reage precisa de um gesto-ícone sem ambiguidade, com ≥4% da altura e à frente dos outros cartões: "calar" = dedo na boca, "chamar" = palma acenando para si, "salto" = agachar e subir ≥10% da altura do quadro. Súplica nunca usa a boca sorridente do talk.

## Lições da revisão (053 · Romanos 8)
- Partícula presa ao rosto (lágrima, suor) só desce, sempre dentro do contorno da cabeça. Na AUDIT, partícula fora da caixa da cabeça e longe do chão = ERRO.
- Objeto carregado a dois (tora, cesto, maca) apoia em ombros ou mãos visíveis, longe dos rostos. A troca de peso ganha um plano próximo com ≥25% da altura.
- A luz divina ilumina o PERSONAGEM, não o quadro. A coluna e a mancha no chão não cobrem o primeiro plano, e o brilho médio fica ≤215 também nas cenas de metáfora.

## Lições da revisão (054 · João 20 — reprovado na 1ª versão)
- A AUDIT de partículas precisa cobrir a faixa da boca e da barba, em coordenadas certas: em NDC o y cresce PARA CIMA. Antes de confiar em "zero erros", TESTE a regra com um caso que precisa falhar. O sopro sai pelo lado, na altura da boca, e só desce depois de passar do contorno da cabeça.
- Objeto manipulado (trave, porta, jarro) se move PELA MÃO: a posição dele é derivada do punho. O alcance do ik é ~0,48 m. Porta abre puxada por uma mão visível, e o objeto continua na mão até pousar.
- Ao trocar de pose, interpole o ALVO da mão, não os ângulos. Nada de `cond ? A : B` como destino do misturaPose. O adereço ligado ao gesto só aparece quando a mão chega.

## Lições da revisão (055 · Visão de Pedro em Jope — reprovado na 1ª versão)
- Brilho preso a uma pessoa se confere em TODOS os planos em que aparece: a mesma escala que some num close vira auréola com câmera alta. Na AUDIT, glow que passa do topo da cabeça na projeção = ERRO.
- Transição de cor de céu entre tons opostos (azul ↔ laranja) passa por uma cor intermediária clara e quente. A interpolação direta em sRGB deixa o céu cinza. Confira o quadro do meio da rampa.
- Quem para numa escada termina no chão ou num patamar visível, nunca no meio da diagonal. TODA porta que abre tem uma mão visível na folha, também quando quem abre está do lado de dentro.

## Lições da revisão 063 (1 Coríntios 11)
- Troca 3D→desenhado só dentro do plano, mesmo tamanho e silhueta (regra 43).
- Pão partido: miolo claro e borda rasgada para a câmera (regra 44).
- Entrega entre sentados no 9:16: insert das mãos; cabeça <60% vale para planos a dois (regra 45).
- Objeto em um dono em todos os quadros; esconder adereço igual de cenário; chama saturada com contorno (regra 46).
- Insert de entrega: sem salto entre quadros; AUDIT barra deslocamento >5% da largura ou tamanho >15% por quadro (regra 47).

## Auditoria nova (068 · Torre de Babel)
- `audit.mjs` confere a PARTIDA (regra 38): a história informa `r.partida = {k: x na tela}` e `r.camKey`; no plano, quem parte se desloca ≥ 1/3 da largura e a câmera não anda.
- Em 068-torre-babel/main.js, a `auditoria()` ganhou: BALÃO de fala dentro do quadro e sem cobrir rosto nenhum; coluna de luz divina com |x| ≤ 0,70 em NDC (regra 41). Casos que precisam falhar: `?teste=balaoRosto|balaoFora|luzBorda|partidaCurta|partidaCam`.
- Geometria com `translate` fora do centro + `contorno()` faz o contorno flutuar (laje preta acima da caixa). Use a geometria centrada e mova a malha.
- Recolhimento do braço: o cotovelo não troca de lado (regra 48).

## Lições da revisão 065 (Torre de Babel)
- z-fighting em peças empilhadas (regra 49).
- Ação divina com fonte e trajeto visíveis (regra 50).
- Partida com ≥25% de altura; rampa de céu de tarde medida quadro a quadro (regra 51).
- Medida declarada pelo construtor para o vídeo todo ("mínimo 44") deve ser medida de novo pelo revisor quadro a quadro: aqui o mínimo real era outro.

## Auditoria nova (069 · Chamada de Eliseu)
- Em 069-eliseu/main.js, `extraAudit()`: OBJETO PELA MÃO (regra 16: as duas pegas do manto a ≤ 2,5% da largura das mãos de quem segura), objeto solto no ar (sem mão, sem voo, sem dono), salto/tamanho do `_dar` por quadro (regra 47), voo atrás de um cartão (regra 40), cotovelo que troca de lado, cor de sangue com bois na cena e BOI cortado pela borda (`_boisInteiros`). Casos que precisam falhar: `?teste=mantoLonge|mantoSolto|mantoSalta|mantoNaoChega|mantoAtras|sangue|boiCortado|cotovelo|partidaCurta|abracoLonge`.
- O manto preso a um cartão é um plano 3D desenhado (polígono de 60 pontos que se transforma: dobrado → aberto → vestido), com a âncora tirada das mãos; vestido, ele fica 3 cm à frente do cartão e deixa o peito livre abaixo de v ≈ 520 (mão no peito vai a v ≈ 545).
- Céu: misturar azul e creme complementares em espaço linear dá CINZA no meio; o horizonte da manhã precisa ser creme-claro esverdeado (#f2f0d0), não pêssego.

## Lições da revisão 066 (Eliseu)
- Regras 52–56: figurante sem cabeça na borda de cima, ajoelhado sem marcador visível, céu medido em toda a altura, objeto da cor da roupa, verbo violento substituído.

## Lições da revisão 067 (Davi arrependido)
- Regras 57–61: ângulo da câmera para ajoelhado, gesto de "tu", moldura de parábola, objeto escondido com braço visível, luz da bênção sobre quem recebe.
- (069 revisão) AUDIT nova: CABEÇA fora do topo com o tronco dentro (cartões e figurantes), MÃO SEM BRAÇO sob o manto, MANTO com < 40 de luminância de diferença das túnicas, objeto carregado fora do meio das mãos (`_segura`), objeto do verbo que percorre < 15% da altura (`_percurso`), cartão dentro do tronco (teste exato no espaço do objeto; a caixa alinhada de um objeto girado dá falso positivo) e o céu medido em faixas de 5% até o horizonte. Testes: `?teste=cabecaCortada|capaLonga|auroraCinza|mantoMarrom|cangaLonge|cangaParada|tronco`.
- Capa/manto vestido: CURTA (só os ombros, até v ≈ 528), senão os braços somem e as mãos ficam soltas. Sentar "no chão" que lê bem = sentado num tronco VISÍVEL logo atrás do cartão, de través para a câmera.
- (069 revisão 2) Objeto 3D carregado diante de um cartão (viga, canga): fica ATRÁS do plano do cartão por mais que a meia-espessura (senão a face da frente passa por cima do corpo), no raio da câmera que passa pelas mãos; ao pousar longe, só a profundidade muda. AUDIT: pontas a ≥ 5% das bordas, mãos à frente da face da viga, ponta pousada ≥ 0,1 m fora do corpo, manto em voo fora da elipse do rosto. `toon2.js` da 069 ganhou `p.sentadoDesce` (assento baixo: o corpo desce até 320 e a cabeça sobe ~17% da tela ao levantar).

## Lições da revisão 068 (Gálatas 2)
- Regras 65–68: metáfora com os dois lados no quadro, piscada fora da palavra-chave, céu acima dos telhados, bordas de cenário reaproveitado. firme = bronca (regra 39 reforçada).

## Auditoria nova (072 · Lucas 7, a pecadora)
- `auditExtra()` em 072-lucas7-pecadora/main.js: LÁGRIMA (nasce fora do nariz, nunca cruza o rosto, só desce — medida em coordenadas da cabeça), FRASCO 3D pela mão (≤ 2,5% da largura), AOS PÉS (cabeça/mão ≤ 60 px dos pés na palavra; pés ≥ 4% da altura), ROSTOS dela e dele ≥ 25% da largura / 0,8 m, Simão sem cara de raiva, coluna de luz |x| ≤ 0,70, BALÃO dentro do quadro e fora dos rostos, presença (quem cabe INTEIRO no quadro tem de estar desenhado) e FATIA (fora do _foco, nada cortado na borda), parede do fundo no OBST. Casos que precisam falhar: `?teste=lagrimaSobe|lagrimaNariz|frascoLonge|frascoSolto|balaoFora|balaoRosto|colunaBorda|mulherFalta|fatia|pesLonge|pesPequenos|rostoColado|simaoRaiva|partidaCurta|aureola|darSalta|cotoveloVira|...`.
- "Aos pés" com câmera alta de lado: Jesus num banco alto com os pés num escabelo (JY = 0,25), pés maiores (`p.pesK`), e ela se curva com `lean` + `aceno` + `nega`/`negaCabelo` (a cabeça desce E vai para o lado). O cartão dela tem canvas mais largo (`MXC`) para o lean não cortar a cabeça.

## Lições da revisão 069 (Lucas 7)
- Regras 72–76: troca de expressão sem V fechado, líquido longe da boca, prostração com a cabeça acima do tampo, palma para cima na pose-base, oclusão por figurante e insert sem meia cabeça.

## Auditoria nova (073 · Vocação de Isaías)
- Em 073-isaias/main.js, bloco `[073]` da `auditoria()`: FATIA de qualquer cartão na borda de lado; serafim INTEIRO com as seis asas (`pontasAsas`); asa na frente do rosto de outro; TENAZ pela mão (≤ 2,5% da largura); BRASA no rosto só na faixa da boca (v 335–420) e encostada ≤ 0,6 s; sem cara de dor no toque (`_semDor`); piscada a ±0,3 s de palavra-chave (`KEYS`, regra 66); mão dentro da cabeça sem `bracoFrente` (mão escondida); objeto-chave inteiro (`_inteiros`, regra 65); FUMAÇA na frente do corpo de um nomeado. A regra da coluna de luz (41) agora só conta onde a coluna aparece (eixo a menos de um raio fora da borda). Casos que precisam falhar: `?teste=fatia|asaCortada|asaRosto2|tenazSolta|brasaOlho|brasaLonga|dor|piscaChave|maoAtras|coroaCortada|fumacaRosto|colunaBorda|luzCabeca|mantoParado|arvoreParada|ceuFaixa|cabecaFora|cotoveloVira|darSalta|partidaCurta|cimaFraco|brilho|fala`.
- `toon2.js` da 073 = o da 070 (solas/queixo/bracoTras) + `falaChoque` (olhos de choque fixos, boca falaN). Asas de serafim são planos 3D filhos do cartão (`asas(k, t, {kR, kP, aberta})`). Troca de ramo do cotovelo (mão no peito → mão estendida): `misturaPose` com `devagarW` (a mão passa devagar pelo braço esticado), senão a AUDIT acusa o cotovelo virando.

## Lições da revisão 070 (Isaías)
- Regras 79–83: asas de pena, luz dentro do cartão de quem recebe, continuidade de pose no corte, caminho da mão sem passar pelo quadril, tenaz com duas pontas.
- (073 revisão) Regra nova na AUDIT: LUZ DO PERDÃO (`_perdao`) com o eixo dentro da meia-largura do cartão de quem recebe; coluna no VÃO entre ele e o outro = ERRO (`?teste=luzVao`). Serafim: asas de PENA (penas arredondadas sobrepostas) abertas na diagonal para os lados, cartão sem orelhas (`p.semOrelhas`). Olhar para cima sem "revirar": `p.ergue` (os traços sobem; pupilas no centro). Expressões `serenoN` (olhos abertos, boca reta) e `perplexo` (sobrancelhas neutras erguidas). Câmera de plano a dois no templo: as folhas da porta ficam em z ≈ 7,5 (câmera atrás delas = quadro preto).

## Lições da revisão 071 (Paralítico)
- Regras 86–90: laje no corte, luz divina diferente da prática, plano dividido que não é corte, sentado com assento, braços cruzados intencionais, brilho entre interior e exterior.

## Lições da revisão 062 (Melquisedeque)
- Regras 91–95: luz medida atrás de quem recebe, assento visível, mão encostada no objeto, chão morto, cabeças separadas na bênção.

## Auditoria nova (075 · Zacarias 12)
- Em 075-zacarias12/main.js, bloco `[075]` da `auditoria()`: LÁGRIMAS (de 072, agora com o QUEIXO e o ERGUE no rosto real: `deslCabeca`), CRUZ (inteira a ≥ 5% das bordas, ≤ 25% da altura, ninguém a < 15 m), MANCHAS que somem 1/3 por palavra numa enumeração ("pecado, impureza, culpa"), JATO de água que chega às mãos em concha, partícula (luz/água) no rosto de QUALQUER cartão, e **MÃO NO QUADRIL** (regras 4/82): mão em v 585–700 com o cotovelo ≥ 45 px para fora por > 3 quadros = ERRO. Casos que precisam falhar: `?teste=lagrimaSobe|lagrimaNariz|cruzGente|cruzPerto|cruzBorda|orbeRosto|orbeNaoChega|aguaRosto|jatoLonge|lavaParada|concha85|quadril|piscaChave|fatia|cabecaFora|ceuFaixa|cotoveloVira|darSalta|colunaBorda|fala|brilho|antebracoX|cortado|citado`.
- **SOLTO → concha com `angMix` ou `flexiona` reprova:** o `angMix` passa as mãos pelo quadril com o cotovelo aberto (~0,2 s); a `flexiona` junta as mãos no meio (regra 77). Use `conchaDe(A, lin(t, a))`: alvo da mão em linha reta, ramo do cotovelo FIXO da concha e ease-out cúbico (a faixa do quadril passa em ~0,08 s).
- "Derramar" = `chuvaLuz()`: gotas douradas com contorno descem de fora do quadro pelo lado de fora da cabeça e chegam às mãos em concha NA palavra (a da frente é o `_dar`). No close, a velocidade cai (≤ 5% da largura por quadro).
- O `audit-teste.mjs` não roda em laço `for … set -- $c` no zsh (não separa palavras): use `sh` com `while read`.

## Lições da revisão 072 (Zacarias 12)
- Regras 96–99: corrigir a função de transição, destino formado antes de a partícula chegar, jato sem ponta de tubo, luz centrada em plano solo, lágrima com rastro do olho, brilho medido nos dois lados do corte.
- (075 revisão) **Concha por DENTRO:** `conchaDe(A, lin(t, a))` em 075 — 1º o ombro parado e o cotovelo COLADO ao corpo (onde está no braço solto), só o antebraço gira e a mão sobe rente à barriga até sair da faixa do quadril; depois reta até a concha. A AUDIT de mão no quadril agora reprova com 2 quadros seguidos; "mãos juntas no meio" só reprova como POSE (> 6 quadros). A concha fica pronta ≥ 0,3 s antes da 1ª gota, e a gota termina NA palma (`GOTA DE LUZ chega antes da concha` = ERRO, `?teste=gotaAntes`).
- (075 revisão) **Praça com lugares fixos** (`LA`, `LB`, `praca()`): todos desenhados em todo plano do lugar; quem ficaria fatiado sai do plano INTEIRO (decidido com a câmera do 1º, do meio e do último quadro, margem de ±0,44 m por causa do cabelo, do capuz e dos braços). A AUDIT de FATIA agora mede u 80/520. Nuvem cortada na borda sai do plano (`nuvensDoPlano`, AUDIT `?teste=nuvemCortada`).
- (075 revisão) **Travessia com ≥ 25% da altura e ≥ 1/3 da largura:** alt·meia-largura é constante (≈ 0,48), então dois que se afastam em sentidos OPOSTOS só cabem saindo a ±0,15 m do centro. Saída usada: o casal TROCA de lado; quem passa vai 1,2–1,4 m à FRENTE, com a câmera alta, e o rosto de trás fica acima da cabeça dele.
- (075 revisão) Brilho no corte entre lugares: meça os dois lados (`brilho.mjs`); a lembrança e a manhã precisam de ambientes mais baixos (`memoria2`, `manha`). Jato d'água na mão: fio fino que passa À FRENTE do braço e termina 1,5 cm atrás de uma pocinha em cada palma (sem a ponta do tubo); transbordo = gotas que caem das bordas das mãos até o chão.

## Lições da revisão 071 v2 (Paralítico)
- Regras 101–104: maca nunca vista de ponta, "pegar" no mesmo plano, coluna contínua da fonte à poça, direção de tela mantida.

## Lições da revisão 073 (Gálatas 3)
- Regras 107–112: leitura do símbolo sem áudio, piscada da troca filtrada, aresta sobre cabeça, batismo em 3/4, tabela de luminância por ambiente, bug de comentário que desliga a AUDIT.

## Auditoria nova (076 · Gálatas 3, após a revisão)
- Em 076-galatas3/main.js, bloco `[076]` da `auditoria()`: VESTE só cresce com a luz já passando do ombro; CONTINUIDADE do manto/avental; salto da veste por quadro; GOTA nas mãos em concha; MÃO no muro; CABEÇAS dos pares; IMERSÃO (olhos ≥ 8 cm acima da água, mão nas costas e FORA do queixo/pescoço, descida que acontece); LUZ atrás de quem recebe e brilhos (≥ +40, medido em pixels com e sem o efeito); CHÃO MORTO; plano com `_foco` e `_alt = 0`; CORTE com salto de brilho > 30; ARESTA vertical do cenário sobre o topo de uma cabeça (com raycast: só a aresta à vista); BOCA/QUEIXO de quem está no `_foco` coberto por outro cartão.
- `troca()` não força mais piscada. Coluna de luz centrada ATRÁS do cartão é permitida. Cartão LARGO (`LARGO[k]`, canvas 1200) para inclinar 25–30° sem cortar a cabeça. Fachadas contínuas na praça (sem juntas verticais). `vinheta(true)` = moldura dourada da lembrança.

## Auditoria nova (077 · Lucas 9, confissão e cruz)
- Bloco `[077]` da `auditoria()` em 077-lucas9-confissao/main.js: PEGAR no mesmo plano (`_pega`: objeto na mão sem a pegada na tela = ERRO; mão a ≤ 2,5% do punho), objeto NA FRENTE do braço que segura, TRAVESSA sobre o tronco (regra 70), cruz com cara de dor/corpo curvado/grande demais, FACE do objeto ≤ 45° (`_faces`, regra 101), COLUNA contínua (base no chão + poça, ponta fora do quadro: regra 103), DIREÇÃO DE TELA por chave (`DIR`, regra 104), FIGURANTE meio escondido ou com o rosto coberto nos planos com altura mínima ≥ 25% (regra 105), Pedro sem raiva, PALMA VERTICAL de quem fala (`_falam`, regra 75), metáfora sem moldura, sorriso no anúncio do sofrimento. No `window.AUDIT`: BRILHO em janela deslizante de 0,5 s atravessando o corte. Casos que precisam falhar: `?teste=pegaCorte|maoLonge|cruzAresta|colunaSolta|colunaSemPoca|cruzFrente|cruzOmbro|cruzDor|figMeio|pedroFirme|palmaVertical|sorriSofre|brilhoCorte|semMoldura|dirInvertida|partidaCurta|...` (30 casos, todos acusam).
- `window.FAIXAS(t)`: mede o quadro renderizado em faixas de 5% (cor média e textura) para o céu cinza e o chão morto.
- Objeto pego da pedra: fica no raio câmera→mão (`noRaio`), 3 cm ATRÁS do cartão (a mão passa por cima do poste). Saco 3D vazio = morph entre o perfil cheio e o murcho (`SACO.userData.morph`).
- `conchaDe(A, k, Bp)` aceita outra pose de destino (ORA → SOLTO, "não" de Jesus) — mas para gesto de UM braço com o mesmo ramo, `reta()` com o alvo acima do quadril (v ≤ 560) basta; `sobe()` pode virar o cotovelo na passagem de fase.

## Lições da revisão 074 (Lucas 9 confissão)
- Regras 118–122: saco de pano e não vaso, conteúdo que sai visível, tronco atrás da cabeça, mãos de vizinhos separadas, KEYS com qualificadores, borda para adereço carregado.
- (077 revisão) SACO = pano 2D (`toon2.desenhaSaco`, também no `p.sacoAbraco`) num cartão virado para a câmera; vazio = pano mole aberto, as moedas CAEM pelo fundo e saem do quadro. `gesto(B, k)`: sai do braço solto POR DENTRO e vai ao alvo pela altura do peito (a AUDIT de quadril agora pega também mão na cintura com o cotovelo > 60 px para fora, v > 552). Cenário (pedra, arbusto, árvore) registrado em `CENARIO` com os troncos: sai do plano se cortado na borda; AUDIT de cenário cortado, TRONCO atrás de cabeça, objeto carregado a ≥ 5% da borda e MÃOS DADAS (< 8% da largura). `troca()` não pisca perto de palavra-chave. Testes novos: `troncoCabeca|cenarioCortado|cruzMargem|maosDadas|quadrilPedro`.

## Lições da revisão 069 v3 (Lucas 7)
- Regra 127: insert 2D baixo e de lado para gestos aos pés. Pendente: unificar a regra 12 (lágrima sai do contorno) com a lição 053 (desce pela bochecha).

## Lições da revisão 075 (João Batista)
- Regras 128–132: coluna em close vira contraluz, luz no bebê e não em quem carrega, jump cut com troca de fundo, verbos de olhar animados, corte na palavra de passagem de tempo, ombros em T, nada encostando na cabeça, ponta do cajado longe do rosto.

## Auditoria nova (079 · Vocação de Jeremias)
- `auditoria079()` em 079-jeremias/main.js (chamada no fim da `auditoria()`): MÃO DE LUZ (só a ponta dos dedos no lábio, ≤ 0,6 s, encostando NA palavra; pontos da mão dentro do rosto só na faixa da boca v 335–420; a coluna de onde ela sai no mesmo quadro; sem cara de dor e sem sorriso no toque), CENÁRIO cortado pela borda (árvores, cidades, nuvens em `SOLTOS`/`NUVENS`: quem fica cortado em algum quadro sai do plano INTEIRO via `soltosDoPlano`; o que é `fixo` no plano dá ERRO), MÃOS de vizinhos a < 8% da largura (regra 121; braços cruzados ficam fora), CAJADO/bebê carregado a ≥ 5% da borda (regra 122), ERGUE O ROSTO ≥ 0,6 com as pupilas no centro (`_ergueEm`), GRUPO na frase com < 6 pessoas (`_grupo`). Troncos de árvore entram nas `ARESTAS` (regra 120). Casos que precisam falhar (32, todos acusam): `?teste=maoTesta|maoLonga|maoNaoToca|maoSemOrigem|dor|sorriToque|nuvemCortada|arvoreCortada|tronco|vizinhos|cajadoBorda|ergueFraco|revira|geralVazio|ramoPequeno|acaoParada|altZero|corteBrilho|cortado|citado|fatia|cabecaFora|ceuFaixa|cotoveloVira|antebracoX|darSalta|gotaLonge|colunaBorda|luzCabeca|piscaChave|quadril|carinho`.
- Rampa de céu azul → laranja sempre passa por um cinza no meio (o horizonte claro-azulado cruza o creme). Saídas usadas: o tempo passa pela LUZ (`campoTarde`: mesmo céu, luz quente e baixa) ou pela mesma família escurecendo (`tensaEsc`). Se precisar da rampa, o ponto onde as cores se cruzam tem de ficar com luminância ≥ 230.
- Mão no quadril ao baixar UMA mão aberta da frente do peito: `angMix` só daquele braço em ~0,12 s (≤ 3 quadros na faixa) ou deixar a mão aberta no peito (`PEITO_ABRE`). Mão no peito → palma estendida trocam de ramo: volte ao SOLTO e use `flexiona`, nunca `misturaPose` direto.

## Lições da revisão 064 (Lucas 9 pães)
- Regras 133–137: cesto na cintura, partes que se dividem encostadas, contagem sem sobreposição, distância no "dar", lago virando céu, cabeça cortada pelo terreno, forma do pão.

## Lições da revisão 076 (Jeremias)
- Regras 138–141: peça fixa escondida fora do seu plano e objeto sem apoio, horizonte longe da cabeça (coroa), limite exato da AUDIT, reflexo da coluna que parece fogo, borda do glow, mão de luz.

## Auditoria nova (080 · 1 Reis 19, Elias e Eliseu)
- Bloco `[080]` em 080-reis19/main.js (`extraAudit`): PORTA de correr (mão no puxador ≤ 2,5% enquanto a folha anda; ninguém entre a folha e a parede), QUEBRA (as pontas quebradas se separam ≥ 3% da altura e mostram o miolo claro), OBJETO SOLTO com estado obrigatório (mão conferida / voo / apoio com a base a ≤ 4 cm), ASSENTO ≤ 70% coberto, LEVANTA (topo da cabeça sobe ≥ 15% da tela), PEGAR no mesmo plano, ÁGUA no rosto, coluna de luz NA FRENTE do cartão. Casos que precisam falhar: `scratchpad/080/testes.sh` (51 casos, todos acusam).
- `maoG(k, lado, ponto, k)`: a mão vai ao ponto do mundo pelo caminho POR DENTRO do `gesto()` — trocou todos os `maoLerpB` que passavam pelo quadril. Mãos no arado: o cartão fica na linha da manopla (`XG`), senão a mão esquerda cruza o meio.
- Armadilha: calcular as mãos (noDesenho) ANTES do `poe()` do cartão usa a posição do quadro anterior — o braço sai esticado "apontando". Sempre `poe()` antes.
- Céu: azul em cima + creme no horizonte SEMPRE passa por cinza; o fim "esquenta" só a luz (`quente()`), e os morros distantes ficaram azul saturado (o azul-acinzentado media como faixa cinza no med.mjs).

## Lições da revisão 077 (1 Reis 19)
- Regras 145–149: cabo de ferramenta visível, líquido descendo na vertical, vapor fora das cabeças, capa sem "pão", deslocamento medido na tela, cena antiga reconferida contra as regras novas.

## Lições da revisão 078 (Gálatas 5)
- Regras 152–156: canga na frente do peito, disputa com posse antes e depois, toque no ombro medido no contato, emenda única, figurantes completos no plano final, mão longe da borda.

## Lições da revisão 080 (Carmelo)
- Regras 169–171: construção visível na tela, escolta sem contato, cor da coluna medida, chamas longe da cabeça, culto sem festa, oferta legível.

## Auditoria nova (084 · José e os sonhos do faraó)
- Bloco `[084]` da `auditoria()` em 084-jose-farao/main.js: CONTA na tela (`_conta`: n itens à vista, inteiros, ≥ 3% da altura, sem sobreposição — vacas medidas pelo corpo e pela cabeça, espigas pela espiga), DEVORAR sem violência (cabeça da magra a < 0,55 m de uma gorda ainda à vista = ERRO; a gorda encolhe quando uma magra se aproxima), SONHO/LEMBRANÇA só com a moldura, VERBO DE OLHAR (`_olhar`), "DAR" com origem e destino a ≥ 8% da largura, José de barba depois de barbeado, TROCA DE ROUPA coberta pelo lençol. Casos que precisam falhar: `scratchpad/084/testes.sh` (27 casos, todos acusam).
- Armadilhas: a `moldura()` tem de ser posicionada DEPOIS da câmera do quadro (antes, ela ficava solta no mundo como um retângulo dourado). A CANGA de 081 está no `CENARIO` e volta a ficar visível no reset: esconda-a depois do `CENARIO.forEach`. Entrega com as DUAS mãos para o lado sempre acusa "mão passa da linha do meio": entregue com uma mão (pela boca do saco, pelo meio do colar) e receba em concha.
- (084 revisão) AUDIT nova: BRAÇO EM T (cotovelo com v < 470 e a mão abaixo dele por > 3 quadros); piscada de QUALQUER cartão dentro de [início − 0,3; fim + 0,3] de toda palavra de 4+ letras (`KEYS_I` lido do JSON), a ±0,3 s das ações ou nos primeiros 0,2 s do plano (`CORTES`); `_grupo` (n pessoas inteiras); CONTA a ≥ 5% das bordas. A pose "tu/manda" passa a ser `TU_R`/`TU_L` (braço estendido à altura do peito; o TU_D antigo era um T). Deitar e levantar na cama: desenho 2D (`CAMA2D`) com o tronco girando no quadril, sob a coberta. Anel: insert DESENHADO preso à câmera (`insertAnel`). Saco carregado: `sacoBaixo` (à frente do corpo, braços quase retos, cotovelos colados). Testes: `scratchpad/084/testes.sh` (30 casos, todos acusam).
