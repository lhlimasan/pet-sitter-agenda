import http from 'node:http';
import { criarServicoAgendamentos } from './agendamentos.js';

function lerCorpoBruto(req) {
  return new Promise((resolve, reject) => {
    let bruto = '';
    req.on('data', (chunk) => {
      bruto += chunk;
    });
    req.on('end', () => resolve(bruto));
    req.on('error', reject);
  });
}

export function criarApp(opcoes = {}) {
  const servico = opcoes.servico || criarServicoAgendamentos(opcoes);

  function tratarRequisicao({ method = 'GET', url = '/', headers = {}, rawBody = '' }) {
    const parsedUrl = new URL(url, 'http://localhost');

    if (method === 'GET' && parsedUrl.pathname === '/health') {
      return { status: 200, body: { status: 'ok', servico: 'pet-sitter-agenda' } };
    }

    if (method === 'GET' && parsedUrl.pathname === '/agendamentos') {
      const petSitter = parsedUrl.searchParams.get('petSitter') || undefined;
      return { status: 200, body: { agendamentos: servico.listar({ petSitter }) } };
    }

    if (method === 'POST' && parsedUrl.pathname === '/agendamentos') {
      let corpo = {};
      if (rawBody && String(rawBody).trim()) {
        try {
          corpo = JSON.parse(rawBody);
        } catch {
          return { status: 400, body: { erro: 'JSON inválido no corpo da requisição.' } };
        }
      }

      const resultado = servico.agendar(corpo);
      if (resultado.erro) {
        return { status: resultado.status, body: { erro: resultado.erro } };
      }
      return { status: resultado.status, body: resultado.dados };
    }

    return { status: 404, body: { erro: 'Rota não encontrada.' } };
  }

  return { servico, tratarRequisicao };
}

export function criarServidor(opcoes = {}) {
  const app = criarApp(opcoes);

  return http.createServer(async (req, res) => {
    try {
      const rawBody = await lerCorpoBruto(req);
      const resposta = app.tratarRequisicao({
        method: req.method,
        url: req.url,
        headers: req.headers,
        rawBody
      });
      res.writeHead(resposta.status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(resposta.body));
    } catch (erro) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ erro: erro.message }));
    }
  });
}
