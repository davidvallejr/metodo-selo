# Alterar e publicar

1. Crie uma branch e altere o `index.html`.
2. Rode `npm test` e confira a tela com `npm run dev`.
3. Abra um pull request e faça o merge.
4. Peça ao Claude, na conta dona da página, para publicar o `index.html` no endereço que está no README.

Enviar para o GitHub **não** atualiza a página sozinho.

A publicação troca só o código; os casos continuam no banco. A página precisa manter declaradas as capacidades `db` e `user`, senão o acompanhamento não carrega.

Para voltar atrás, publique o `index.html` de um commit anterior.

## Cuidados

- Não coloque dados de clientes em `testes/`.
- Não mude a ordem da lista de tipos. Veja `dados.md`.
