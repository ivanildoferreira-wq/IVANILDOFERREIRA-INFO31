# Missão 04 — respostas e verificação técnica

Projeto: Projeto Integrador Web, na pasta da Aula 02. Implementação no commit [602286f](https://github.com/ivanildoferreira-wq/IVANILDOFERREIRA-INFO31/commit/602286f8af91bcd5a05d1a5bdc5412dc803a65b6).

## Explicação individual — roteiro para estudo
O formulário controla título e descrição com ref e v-model. A função validarSugestao usa trim nas pontas; aceita título de 5 a 60 e descrição de 15 a 300. Os erros pertencem a cada campo. Se houver erro, a função registrar retorna sem emitir; se válido, emite sugestao com os dados normalizados e limpa os campos. App.vue escuta o evento e atualiza total e última sugestão. O interesse dos cartões é um estado separado; recarregar reinicia os valores. Para demonstrar uma alteração, mudar o limite mínimo de título na função e na instrução visível, testar os novos limites e restaurar a regra oficial.

## Testes efetivamente executados
Em 02/12/2026, execução direta da função JavaScript publicada em ambiente de avaliação isolado, sem navegador: 13/13 casos passaram.

| IDs | Entrada | Esperado e observado |
|---|---|---|
| T01–T02 | vazio e espaços | inválido, dois erros |
| T03 | 4, 5, 60, 61 caracteres | rejeita, aceita, aceita, rejeita |
| T04 | 14, 15, 300, 301 caracteres | rejeita, aceita, aceita, rejeita |
| T05 | espaços externos/internos e quebra de linha | trim externo e preservação interna |
| T06 | um campo inválido por vez | erro apenas nesse campo |
| T07–T15 | interação, teclado, contadores, recarga | NÃO VERIFICADO no navegador |
| T16 | build | NÃO VERIFICADO |

A verificação isolada não comprova a interação da tela. Execute npm ci, npm test, npm run build e, com npm run dev ativo, node course/runner.mjs check 04. O verificador oficial foi incorporado sem alterações de rubrica. Requer ambiente e navegador preparados pelo professor.

Uso de IA: ChatGPT auxiliou a implementação, revisão e testes. Explicação e demonstração individual, ficha visual e envio ao professor permanecem pendentes; não se presume aprovação.
