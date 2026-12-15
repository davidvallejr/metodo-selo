# Método S.E.L.O.

Método interno da Place2u para que cada consultor resolva a causa dos problemas da carteira e prove que eles não voltaram. Substitui a ronda R.A.D.A.R.

**Segurar → Encontrar a causa → Lacrar → Observar**

- Página em uso: https://claude.ai/artifact/VApqjpZWd8YKeWTMKgPVWM (só abre para quem recebeu acesso)
- Uso interno. A página cita contas de clientes: mantenha este repositório privado.

## O que tem aqui

| Caminho | Para que serve |
|---|---|
| `index.html` | A página inteira: método, acompanhamento, ficha e regras |
| `docs/metodo.md` | As regras do método, prazos e exigências |
| `docs/dados.md` | Como cada caso é guardado |
| `docs/publicar.md` | Como alterar, publicar e voltar atrás |
| `testes/regras.test.js` | Confere as etapas, os prazos e a quebra de lacre |
| `testes/simular.js` | Abre a página com casos fictícios, sem tocar nos reais |

## Usar no computador

Precisa do Node 20 ou mais novo. Não há nada para instalar.

```bash
npm test
```

```bash
npm run dev
```

O segundo comando abre a simulação em http://localhost:8799. O que for alterado nela some ao recarregar.

## Onde ficam os casos

Os casos reais ficam no banco da página publicada, não neste repositório. O Git guarda o código e a documentação; ele não é cópia de segurança dos casos.
