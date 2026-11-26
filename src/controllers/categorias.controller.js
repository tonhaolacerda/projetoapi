// Controller de categorias: traduz HTTP (req/res) para chamadas ao service.
import * as categoriasService from '../services/categorias.service.js';

export async function listar(req, res) {
  res.json(await categoriasService.listar());
}

export async function buscarPorId(req, res) {
  res.json(await categoriasService.buscarPorId(req.params.id));
}

export async function criar(req, res) {
  res.status(201).json(await categoriasService.criar(req.body));
}
