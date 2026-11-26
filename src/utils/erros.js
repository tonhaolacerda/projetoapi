// Erro com status HTTP. Os services lançam este erro e o middleware de erro (app.js)
// transforma em resposta JSON { erro: "mensagem" }.
export class ErroHttp extends Error {
  constructor(status, mensagem) {
    super(mensagem);
    this.status = status;
  }
}
