# Dados de um caso

Cada caso é um documento em `casos/{id}` no banco da página.

| Campo | Conteúdo |
|---|---|
| `ficha` | Campos preenchidos na ficha (lista em `F`, no `index.html`) |
| `oc` | Ocorrências: `[{ d: "AAAA-MM-DD", t: "o que aconteceu" }]` |
| `hist` | Eventos do caso, no mesmo formato |
| `quebras` | Vezes em que voltou depois da trava |
| `inicio` | Data de onde contam os prazos |
| `rev` | Data em que a liderança conferiu o selo, ou vazio |
| `arq` | `true` quando arquivado |

A etapa não é gravada: `gate()` calcula a partir da ficha.

`ficha.tipo` guarda a **posição** do problema na lista `C` do `index.html`. Tipo novo entra no fim da lista. Mudar a ordem troca o tipo dos casos que já existem.

Quem tem acesso de Colaborador altera qualquer caso. Leitor só vê.
