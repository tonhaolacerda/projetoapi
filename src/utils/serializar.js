// Converte um documento do MongoDB para o formato devolvido pela API:
// troca `_id` (ObjectId) por `id` (string com 24 caracteres hexadecimais).
export function paraApi(documento) {
  if (!documento) {
    return null;
  }
  const { _id, ...resto } = documento;
  return { id: _id.toString(), ...resto };
}
