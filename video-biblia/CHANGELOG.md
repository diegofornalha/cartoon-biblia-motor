# Vídeo bíblico: o que mudou

Uma seção por versão, a mais nova em cima, em linguagem de quem usa. A versão de cima é a `versao` do módulo no
`modulos.json` (o `ferramentas/checar.sh` confere).

## 0.1.1

- A página do Estúdio ganhou tema claro e escuro: ela segue o tema escolhido no app (antes era sempre escura, mesmo
  com o app no modo claro). Textos, botões, avisos de erro e campos foram conferidos nos dois temas.

## 0.1.0

- Primeira versão do Estúdio: você envia a narração (e, se tiver, o JSON com o tempo de cada palavra); o agente propõe
  os planos presos às palavras e você aprova; ele constrói a cena e confere quadro a quadro; um revisor só de leitura
  olha as folhas de quadros e aponta problemas (até 3 rodadas); você aprova a folha de teste; o Estúdio renderiza,
  mede o brilho e o céu e entrega o MP4.
- A biblioteca única (`lib/`), o contrato da cena e as ferramentas também rodam pelo terminal, sem o app.
