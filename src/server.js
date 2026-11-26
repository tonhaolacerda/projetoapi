import 'dotenv/config';
import app from './app.js';
import { conectar, desconectar } from './config/database.js';

const porta = process.env.PORT || 3000;

try {
  await conectar();
} catch (erro) {
  console.error('Falha ao conectar ao MongoDB:', erro.message);
  process.exit(1);
}

const servidor = app.listen(porta, () => {
  console.log(`API rodando em http://localhost:${porta}`);
});

async function encerrar() {
  servidor.close();
  await desconectar();
  process.exit(0);
}
process.on('SIGINT', encerrar);
process.on('SIGTERM', encerrar);
