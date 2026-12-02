import { criarServidor } from './app.js';

const porta = Number(process.env.PORT || 3000);
const servidor = criarServidor();

servidor.listen(porta, () => {
  console.log(`API pet-sitter-agenda rodando em http://localhost:${porta}`);
});
