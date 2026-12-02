# Aulas 03 e 04 — Implementação e roteiro de conferência

## Aula 03
- Props: o App fornece título e descrição a cada ProjectCard.
- Estado: cada instância usa ref(false); marcar uma não marca a outra.
- Clique: @click chama marcarInteresse; o ref muda e o botão fica desabilitado.
- Evento: emit('interesse', props.titulo) avisa o pai, que atualiza o total e último título.

## Aula 04
SuggestionForm mantém os campos e feedback locais. validarSugestao normaliza com trim e verifica limites inclusivos (5–60; 15–300). O evento sugestao entrega somente dados válidos ao App. O resumo de sugestões é independente dos interesses e é reiniciado ao recarregar.

## Validação a realizar no ambiente de desenvolvimento
- `npm ci` (lockfile e dependências oficiais adicionados), `npm run dev`, `npm run build`.
- `node --test tests/validacao.test.js` para verificar a regra isolada.
- Conferir T01–T16 no navegador, conforme a [missão oficial](https://github.com/thalesvalente/teaching-web-development/blob/HEAD/lessons/aula-04-formularios-validacao/ATIVIDADE.md).
- Conferir teclado, Enter em input e textarea, limpeza, repetição, recarga e independência dos cartões.
- O verificador oficial foi adicionado; executar `node course/runner.mjs check 04` com o servidor ativo.

## Evidências e autoria
Implementação auxiliada por IA (ChatGPT). A revisão posterior confirmou 13/13 casos da função pura; veja TESTES_E_RESPOSTAS.md. Não foram executados build, navegador, checker oficial nem demonstração individual. Testes e ficha de entrega devem registrar apenas resultados realmente observados; não há aprovação ou envio ao professor confirmado.
