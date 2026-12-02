# Evidências — Aula 07

Preencha a ficha interativa para registrar nomes e autoavaliação. Este roteiro pode ficar no repositório **sem dados pessoais**; guarde documentos identificados apenas no canal privado de entrega.

| Informação | Registro da equipe |
|---|---|
| Trilha | EDA (aplicativo); rubrica técnica testa ambas |
| Commit avaliado | b36b705ce8ae692e7afdbe9b202b3350697dd3c7 |
| Arquivos alterados | src/missoes.mjs; integração no app EDA |
| Nota de `npm run nota` | Pendente / 10,0 |
| Critérios que passaram | 20/20 na execução isolada da rubrica |
| Critérios ainda pendentes ou falhando | Nenhum na lógica; interface ainda não verificada |
| Dispositivo, navegador, orientação e largura | Pendente |

## Testes observados no app

| Teste | Esperado | Observado / evidência |
|---|---|---|
| Busca e categoria | Recorte correto; coleção preservada | Não testado |
| Período EDA | Apenas período selecionado, combinado com filtros | Não testado / não se aplica |
| Limpar | Todos os registros reaparecem | Não testado |
| Carregando / vazio / erro | Mensagens distintas e recuperação | Não testado |
| Dois cartões e retorno | Detalhe correspondente; filtro preservado ao voltar | Não testado |
| Gráfico e cartões | Mesmo recorte; unidades claras | Não testado |
| Teclado, toque, orientação | Controles alcançáveis e texto legível | Não testado |
| Leitor de tela disponível | Rótulos e valores compreensíveis | Não testado |

## Explicação da equipe

Qual mudança resolveu o problema? Por que o filtro não deve apagar a coleção?

A busca normaliza título e termo e combina os critérios por interseção. A coleção original permanece intacta para restaurar todos os registros ao limpar. Resumo e lista derivam do mesmo recorte; IDs permanecem estáveis.

## Uso de IA

ChatGPT: revisão, implementação e execução isolada dos 20 critérios. Alterações humanas posteriores e validação visual ainda não registradas.

## Próxima ação

Executar npm run nota para gerar relatório, npm run web e typecheck, conferir retorno e estados em dispositivo real e exportar ficha.

## Registro da revisão técnica — 02/12/2026
- Código avaliado: commit b36b705ce8ae692e7afdbe9b202b3350697dd3c7.
- Funções: 20/20 critérios passaram em execução direta da rubrica original, 10,0/10.
- Ambiente: JavaScript isolado, sem interface. Não executado: Expo, captura de tela, relatório HTML/PDF, teste em dispositivo e validação humana.
- IA: ChatGPT auxiliou implementação e revisão. Não se presume autoria individual ou entrega ao professor.
