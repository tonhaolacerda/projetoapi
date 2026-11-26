import * as lancamentosModel from '../models/lancamentos.model.js';
import * as categoriasModel from '../models/categorias.model.js';
import * as contasService from './contas.service.js';
import { ErroHttp } from '../utils/erros.js';
import { paraApi } from '../utils/serializar.js';

async function obterLancamentoOuFalhar(id) {
  const lancamento = await lancamentosModel.buscarPorId(id);
  if (!lancamento) {
    throw new ErroHttp(404, 'Lançamento não encontrado');
  }
  return lancamento;
}

export async function listar() {
  const lancamentos = await lancamentosModel.buscarTodas();
  return lancamentos.map(paraApi);
}

export async function buscarPorId(id) {
  return paraApi(await obterLancamentoOuFalhar(id));
}

export async function criar({ conta_id, categoria_id, tipo, valor, descricao = '' } = {}) {
  if (typeof conta_id !== 'string' || typeof categoria_id !== 'string') {
    throw new ErroHttp(400, 'conta_id e categoria_id devem ser informados como texto');
  }
  if (!['receita', 'gasto'].includes(tipo)) {
    throw new ErroHttp(400, "tipo deve ser 'receita' ou 'gasto'");
  }
  if (typeof valor !== 'number' || !Number.isFinite(valor) || valor <= 0) {
    throw new ErroHttp(400, 'valor deve ser um número maior que zero');
  }
  if (typeof descricao !== 'string') {
    throw new ErroHttp(400, 'descricao deve ser um texto');
  }

  const conta = await contasService.obterContaOuFalhar(conta_id);
  if (!(await categoriasModel.buscarPorId(categoria_id))) {
    throw new ErroHttp(404, 'Categoria não encontrada');
  }

  if (tipo === 'gasto') {
    const saldo = await contasService.saldoAtual(conta);
    if (valor > saldo) {
      throw new ErroHttp(422, `Saldo insuficiente (saldo: ${saldo})`);
    }
  }

  const id = await lancamentosModel.inserir({
    conta_id: conta._id.toString(),
    categoria_id,
    tipo,
    valor,
    descricao,
    criadoEm: new Date(),
  });
  return buscarPorId(id.toString());
}

export async function atualizar(id, { descricao } = {}) {
  await obterLancamentoOuFalhar(id);
  if (typeof descricao !== 'string') {
    throw new ErroHttp(400, 'Informe a descricao');
  }
  await lancamentosModel.atualizar(id, { descricao });
  return buscarPorId(id);
}

export async function remover(id) {
  const lancamento = await obterLancamentoOuFalhar(id);

  if (lancamento.tipo === 'receita') {
    const conta = await contasService.obterContaOuFalhar(lancamento.conta_id);
    const saldo = await contasService.saldoAtual(conta);
    if (saldo - lancamento.valor < 0) {
      throw new ErroHttp(422, 'Não pode excluir, a conta ficaria negativa');
    }
  }

  await lancamentosModel.remover(id);
}
