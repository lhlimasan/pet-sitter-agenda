import test from 'node:test';
import assert from 'node:assert/strict';
import { avaliarPayloadHook, inspecionarTexto } from '../scripts/bloqueia-segredo.js';

test('Segurança (Hook Antigravity): bloqueia gravação com chave de API fixa', () => {
  const chaveFalsa = `sk-ant-${'x'.repeat(40)}`;
  const resposta = avaliarPayloadHook({
    toolCall: {
      name: 'write_file',
      args: {
        Path: 'src/config.js',
        Content: `export const CHAVE = "${chaveFalsa}";`
      }
    }
  });

  assert.equal(resposta.decision, 'deny');
  assert.match(resposta.reason, /segredo/i);
});

test('Segurança (Hook Antigravity): permite código limpo usando process.env', () => {
  const resposta = avaliarPayloadHook({
    toolCall: {
      name: 'write_file',
      args: {
        Path: 'src/config.js',
        Content: 'export const CHAVE = process.env.API_KEY;'
      }
    }
  });

  assert.equal(resposta.decision, 'allow');
});

test('Segurança (Pre-commit): bloqueia arquivo sensível .env', () => {
  const conteudoEnvFalso = ['SENHA', '123'].join('=');
  const resultado = inspecionarTexto(conteudoEnvFalso, '.env');
  assert.equal(resultado.bloqueado, true);
  assert.match(resultado.motivo, /\.env/i);
});
