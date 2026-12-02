# Aula 06 — Do toque ao registro (EDA)

## Laboratório — respostas comentadas
M1: app/acoes/index.tsx (lista), app/acoes/[id].tsx (detalhe dinâmico), app/acoes/nova.tsx (formulário estático), app/_layout.tsx (Stack). Cada arquivo corresponde a uma rota; extensão e pasta app não aparecem na URL.

M2: router.push preserva a lista. String(item.id) === id encontra o item certo; se inexistente, mostrar mensagem e botão Voltar. canGoBack() ? back() : replace('/acoes') permite retornar mesmo de uma entrada direta.

M3: value e onChangeText ligam o campo ao estado. trim remove espaços nas extremidades. Título deve ter pelo menos 3 caracteres e descrição/resumo pelo menos 10. Erros por campo orientam a correção.

M4: validar antes de criar; compartilhar coleção entre telas pelo provider; router.replace(detalheCriado) impede voltar ao formulário salvo; ref de trava impede dois registros no mesmo envio.

## Testes esperados — ainda não observados no Expo
- Dois IDs distintos e um inexistente: detalhe correspondente ou aviso, com retorno seguro.
- Vazio e espaços: dois erros; título 2/3 e descrição 9/10: limites inclusivos.
- Válido: cria uma ação na lista e abre seu detalhe. Duplo toque: uma única ação.
- Voltar: lista, não formulário já salvo. Recarregar: dados da sessão reiniciados.
- Ações são separadas de indicadores, ambos fictícios.

Código implementado no commit 79d23d4. Auxílio de IA: ChatGPT. Ficha interativa, testes visuais, XP e PDF de entrega ainda precisam de verificação no ambiente da equipe; as respostas acima são um roteiro, não comprovante de realização.
