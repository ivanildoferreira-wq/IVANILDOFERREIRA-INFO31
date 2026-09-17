# Boss Fight — Teste Cego por Pares

## Regra dos 60 segundos

A dupla visitante usa a interface **sem receber explicação**. A dupla autora não pode apontar onde tocar.

### Visitante

- O que parece acionável?
- O toque produz resposta perceptível?
- Algum estado depende apenas de cor?
- O texto e a hierarquia estão claros?
- Há algo apertado, ambíguo ou difícil de tocar?

**Uma barreira observada:**

> O botão de filtro parecia acionável, mas não tinha feedback claro de interação nem rótulo acessível que explicasse a ação. O estado visual dependia mais da cor do que da semântica da interface, e o alvo de toque era pouco confortável para uso em mobile.

### Autores

**Correção escolhida:**

> Ajustamos o botão para oferecer feedback visual ao pressionar, ampliamos o alvo de toque e adicionamos `accessibilityRole`, `accessibilityLabel` e `accessibilityState` para tornar a ação clara e acessível.

**Arquivo/trecho alterado:**

> [teaching-mobile/lessons/3/aula05-eda/app/index.tsx](../app/index.tsx)

### Confirmação do visitante

Depois da correção, a tarefa ficou mais clara? `sim`

Comentário curto:

> O botão ficou mais evidente, a resposta ao toque ficou perceptível e a ação de filtrar passou a ser mais compreensível sem explicação adicional.
