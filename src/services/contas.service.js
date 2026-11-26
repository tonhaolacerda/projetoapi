import * as contasModel from '../models/contas.model.js';
import * as lancamentosModel from '../models/lancamentos.model.js';
import { ErroHttp } from '../utils/erros.js';
import { paraApi } from '../utils/serializar.js';

const arredondar = (n) => Math.round(n * 100) / 100;

function calcularSaldo(conta, lancamentos) {
  const total = lancamentos.reduce(
    (saldo, l) => saldo + (l.tipo === 'receita' ? l.valor : -l.valor),
    conta.saldo_inicial
  );
  return arredondar(total);
}

export async function obterContaOuFalhar(id) {
  const conta = await contasModel.buscarPorId(id);
  if (!conta) {
    throw new ErroHttp(404, 'Conta não encontrada');
  }
  return conta;
}

export async function saldoAtual(conta) {
  const lancamentos = await lancamentosModel.buscarTodas({ conta_id: conta._id.toString() });
  return calcularSaldo(conta, lancamentos);
}

export async function listar() {
  const [contas, lancamentos] = await Promise.all([
    contasModel.buscarTodas(),
    lancamentosModel.buscarTodas(),
  ]);
  return contas.map((conta) => {
    const doConta = lancamentos.filter((l) => l.conta_id === conta._id.toString());
    return { ...paraApi(conta), saldo: calcularSaldo(conta, doConta) };
  });
}

export async function buscarPorId(id) {
  const conta = await obterContaOuFalhar(id);
  return { ...paraApi(conta), saldo: await saldoAtual(conta) };
}

export async function criar({ nome, saldo_inicial = 0 } = {}) {
  if (typeof nome !== 'string' || !nome.trim()) {
    throw new ErroHttp(400, 'Informe o nome');
  }
  if (typeof saldo_inicial !== 'number' || !Number.isFinite(saldo_inicial) || saldo_inicial < 0) {
    throw new ErroHttp(400, 'saldo_inicial deve ser um número maior ou igual a zero');
  }
  const id = await contasModel.inserir({ nome: nome.trim(), saldo_inicial });
  return buscarPorId(id.toString());
}

export async function atualizar(id, { nome } = {}) {
  await obterContaOuFalhar(id);
  if (typeof nome !== 'string' || !nome.trim()) {
    throw new ErroHttp(400, 'Informe o nome');
  }
  await contasModel.atualizar(id, { nome: nome.trim() });
  return buscarPorId(id);
}

export async function remover(id) {
  const conta = await obterContaOuFalhar(id);
  const lancamentos = await lancamentosModel.buscarTodas({ conta_id: conta._id.toString() });
  if (lancamentos.length > 0) {
    throw new ErroHttp(409, 'Conta tem lançamentos');
  }
  await contasModel.remover(id);
}
