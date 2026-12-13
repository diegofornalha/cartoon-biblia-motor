# Contribuindo / Contributing

Contribuições são bem-vindas, **em português ou em inglês** — issues, PRs e comentários nos dois idiomas.
Contributions are welcome **in Portuguese or English** — issues, PRs and comments in either language.

## Rodar localmente / Running locally
```sh
sh ferramentas/checar.sh                   # a prova inteira: sintaxe, versão, manifesto, Estúdio, instalação (termina em erros: 0)
npm test                                   # unidade: lib/, tools/, manifesto e Estúdio (sem navegador e sem o Claude)
export LEMO_DIR=/caminho/do/lemo-opuscar   # veja o README para instalar (commit 439b98a)
npm run test:integracao                    # abre as páginas de verdade: auditoria e casos que PRECISAM falhar
node tools/audit.mjs exemplos/081-galatas5
tools/render.sh exemplos/081-galatas5 narracao.mp3 saida.mp4
node tools/med.mjs saida.mp4
```
Nada aqui precisa do app meu-bot nem de rede (fora o clone do lemo-opuscar e o navegador dele).

## Uma história nova / A new story
1. `cp -R video-biblia/modelo cenas/NNN-nome` e o JSON de tempos da narração como `tempos.json` na pasta.
2. Escreva o `cena.js` seguindo `CONTRATO.md`, `MANUAL.md` e `REGRAS-CURTAS.md`.
3. `node tools/audit.mjs cenas/NNN-nome` até `OK`; render e `med.mjs` sem `✗`.
4. Para virar exemplo, mova para `exemplos/` com o JSON de tempos. **Nunca** commite áudio ou vídeo (`*.mp3`, `*.mp4`):
   o `.gitignore` já barra.

## Uma função nova na biblioteca / A library feature
- Vale ir para a `lib/` o que duas histórias usariam igual. O que é de uma história só fica no `cena.js` dela.
- Mudança na `lib/` não pode mudar um vídeo aprovado sem querer: renderize os `exemplos/` e compare com o MP4 anterior
  (`ffmpeg -i novo.mp4 -i antigo.mp4 -lavfi ssim -f null -`; esperado ≥ 0,99 se a mudança não é visual).
- Opções novas do desenho entram no `lib/toon2.js` como `p.algo` opcional: sem a opção, o desenho fica idêntico.
- Estado do quadro vai em `S` (`lib/estado.js`), nunca numa variável global solta; o que um módulo cria por quadro é
  zerado com `aoReiniciar()`.

## Toda regra nova precisa de um teste que falha / Every new rule needs a must-fail test
Uma regra da auditoria só entra com um caso que **precisa falhar**:
- regra da `lib/` (genérica): um teste em `tests/lib.test.mjs` ou `tests/tools.test.mjs` quando dá para testar sem
  navegador, e um caso `?teste=nome` num exemplo + uma linha em `tests/integracao.test.mjs`;
- regra de uma história: no `extras` do `cena.js`, com o caso em `teste(T, t)`.
Teste também o limite exato (ex.: 2 quadros, 0,8 s) — o limite segue a regra escrita.

## Commits e PRs / Commits and PRs
- Mudou o módulo: suba a `versao` no `modulos.json` e escreva a seção nova no topo do `video-biblia/CHANGELOG.md` (o `checar.sh` confere que batem).
- Um assunto por commit, mensagem no imperativo ou descritiva, curta na 1ª linha (`lib: …`, `tools: …`,
  `exemplos/081: …`, `docs: …`), com o porquê no corpo quando não for óbvio.
- PR pequeno, com: o que muda, como testou (`npm test`, auditoria, SSIM quando mexe no desenho) e, se for visual,
  um quadro antes/depois.
- O CI (`.github/workflows/testes.yml`) roda os testes de unidade em todo PR, inclusive de forks, só com leitura e
  sem segredos.
- Ao contribuir, você concorda em licenciar sua contribuição sob a licença MIT do repositório.
