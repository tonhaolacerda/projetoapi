import * as categoriasModel from '../models/categorias.model.js';
import { ErroHttp } from '../utils/erros.js';
import { paraApi } from '../utils/serializar.js';

export async function listar() {
  const categorias = await categoriasModel.buscarTodas();
  return categorias.map(paraApi);
}

export async function buscarPorId(id) {
  const categoria = await categoriasModel.buscarPorId(id);
  if (!categoria) {
    throw new ErroHttp(404, 'Categoria não encontrada');
  }
  return paraApi(categoria);
}

export async function criar({ nome } = {}) {
  if (typeof nome !== 'string' || !nome.trim()) {
    throw new ErroHttp(400, 'Informe o nome');
  }
  const id = await categoriasModel.inserir({ nome: nome.trim() });
  return buscarPorId(id.toString());
}
