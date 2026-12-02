# M1 — Scanner de Barreiras

Auditoria retrospectiva por leitura do código anterior à integração (não é observação presencial de 60 segundos). A equipe deve confirmar na interface.

| Barreira identificada no código anterior | Evidência | Impacto | Prioridade |
|---|---|---|---|
| Imagem didática local não utilizada | app/index.tsx não importava Image | contextualização e hierarquia visual | média |
| Controles sem quebra de linha | flexDirection row, sem flexWrap | telas estreitas e texto ampliado | alta |
| Contraste potencialmente reduzido quando filtro ativo e pressionado | fundo claro aplicado após estilo ativo, texto branco mantido | baixa visão | alta |

Correções: flexWrap nos controles; feedback pressed por opacidade sem trocar fundo ativo por claro; imagem local decorativa. O filtro continua alternando todos/atenção e os indicadores são informativos. Teste visual e observação por pares precisam ser registrados pela equipe; nenhuma captura foi fabricada.
