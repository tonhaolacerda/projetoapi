// Controller de lançamentos: traduz HTTP (req/res) para chamadas ao service.
import * as lancamentosService from '../services/lancamentos.service.js';

export async function listar(req, res) {
  res.json(await lancamentosService.listar());
}

export async function buscarPorId(req, res) {
  res.json(await lancamentosService.buscarPorId(req.params.id));
}

export async function criar(req, res) {
  res.status(201).json(await lancamentosService.criar(req.body));
}

export async function atualizar(req, res) {
  res.json(await lancamentosService.atualizar(req.params.id, req.body));
}

export async function remover(req, res) {
  await lancamentosService.remover(req.params.id);
  res.status(204).end();
}
