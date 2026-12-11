# projetoapi

API REST de finanças pessoais (contas, categorias e lançamentos) com Node.js, Express 5 e MongoDB.

## MVC

Fluxo de uma requisição: routes -> controllers -> services -> models -> MongoDB


src/
├── server.js        
├── app.js           
├── config/         
├── routes/          
├── controllers/     
├── services/        
├── models/          
└── utils/           


## Como rodar

Pré-requisitos: Node.js e Docker Desktop aberto

npm install
cp .env.example .env     # no PowerShell: copy .env.example .env
npm run dev              # sobe o MongoDB via docker compose e inicia a API com --watch


O npm run dev e o npm start iniciam o container do MongoDB automaticamente.

### Scripts do banco

Usam o docker-compose.yml da raiz do projeto.

- npm run db:up - sobe o MongoDB
- npm run db:down - para e remove o container (os dados são mantidos)
- npm run db:logs - acompanha os logs do MongoDB
- npm run db:reset - remove o container e apaga os dados

## Endpoints da API

Os ids são strings geradas pelo MongoDB (ex.: `"65f1c2a9e4b0a1b2c3d4e5f6"`).

### Contas
- GET /contas - Lista todas as contas cadastradas trazendo o cálculo do saldo atualizado em tempo real.
- GET /contas/:id - Busca os detalhes de uma conta específica pelo ID.
- POST /contas - Cria uma nova conta (nome, saldo_inicial opcional, número >= 0).
- PUT /contas/:id - Atualiza o nome de uma conta existente.
- DELETE /contas/:id - Remove uma conta (bloqueado caso a conta possua lançamentos vinculados).

### Categorias
- GET /categorias - Lista todas as categorias cadastradas.
- GET /categorias/:id - Busca os detalhes de uma categoria específica pelo ID.
- POST /categorias - Cria uma nova categoria (`nome`).

### Lançamentos
- GET /lancamentos - Lista todos os lançamentos (receitas e gastos) efetuados.
- GET /lancamentos/:id - Busca os detalhes de um lançamento específico pelo ID.
- POST /lancamentos - Cria um novo lançamento de movimentação financeira (`conta_id`, `categoria_id`, `tipo`: `receita` | `gasto`, `valor` > 0, `descricao` opcional).
  - Regra: impede lançamentos do tipo `gasto` caso o valor ultrapasse o saldo atual da conta.
- PUT /lancamentos/:id - Atualiza a descrição de um lançamento existente.
- DELETE /lancamentos/:id - Remove um lançamento.
  - Regra: impede a exclusão de uma `receita` caso essa remoção deixe o saldo da conta negativo.
