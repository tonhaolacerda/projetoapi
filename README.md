
Endpoints da API

Os ids são strings geradas pelo MongoDB (ex.: `"65f1c2a9e4b0a1b2c3d4e5f6"`).

 Contas

`GET /contas` - Lista todas as contas com o saldo atualizado em tempo real.
`GET /contas/:id` - Busca uma conta pelo ID.
`POST /contas` - Cria uma conta (`nome`, `saldo_inicial` opcional, número >= 0).
`PUT /contas/:id` - Atualiza o nome de uma conta.
`DELETE /contas/:id` - Remove uma conta (bloqueado se houver lançamentos vinculados).

Categorias

`GET /categorias` - Lista todas as categorias.
`GET /categorias/:id` - Busca uma categoria pelo ID.
`POST /categorias` - Cria uma categoria (`nome`).

Lançamentos

`GET /lancamentos` - Lista todos os lançamentos.
`GET /lancamentos/:id` - Busca um lançamento pelo ID.
`POST /lancamentos` - Cria um lançamento (`conta_id`, `categoria_id`, `tipo`: `receita` | `gasto`, `valor` > 0, `descricao` opcional).
 Regra: impede `gasto` com valor maior que o saldo atual da conta.
`PUT /lancamentos/:id` - Atualiza a descrição de um lançamento.
`DELETE /lancamentos/:id` - Remove um lançamento.
  - Regra: impede a exclusão de uma `receita` se isso deixar o saldo da conta negativo.
