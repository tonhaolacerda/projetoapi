// Controller de contas: traduz HTTP (req/res) para chamadas ao service.
// No Express 5, erros lançados em funções async chegam automaticamente ao middleware de erro.
import * as contasService from '../services/contas.service.js';

export async function listar(req, res) {
  res.json(await contasService.listar());
}

export async function buscarPorId(req, res) {
  res.json(await contasService.buscarPorId(req.params.id));
}

export async function criar(req, res) {
  res.status(201).json(await contasService.criar(req.body));
}

export async function atualizar(req, res) {
  res.json(await contasService.atualizar(req.params.id, req.body));
}

export async function remover(req, res) {
  await contasService.remover(req.params.id);
  res.status(204).end();
}
