import test from 'node:test';
import assert from 'node:assert/strict';
import { criarApp } from '../src/app.js';

const RELOGIO_FIXO = () => new Date('2026-12-01T10:00:00-03:00');

test('HTTP: GET /health devolve status ok', () => {
  const app = criarApp({ relogio: RELOGIO_FIXO });
  const res = app.tratarRequisicao({ method: 'GET', url: '/health' });

  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
  assert.equal(res.body.servico, 'pet-sitter-agenda');
});

test('HTTP: POST /agendamentos cria visita (201) e aparece no GET /agendamentos', () => {
  const app = criarApp({ relogio: RELOGIO_FIXO });

  const resPost = app.tratarRequisicao({
    method: 'POST',
    url: '/agendamentos',
    rawBody: JSON.stringify({
      petSitter: 'carla',
      tutor: 'maria',
      pet: 'Bidu',
      inicio: '2026-12-01T14:00:00-03:00',
      fim: '2026-12-01T15:00:00-03:00'
    })
  });

  assert.equal(resPost.status, 201);
  assert.equal(resPost.body.pet, 'Bidu');

  const resGet = app.tratarRequisicao({ method: 'GET', url: '/agendamentos' });
  assert.equal(resGet.status, 200);
  assert.equal(resGet.body.agendamentos.length, 1);
});

test('HTTP: POST /agendamentos inválido devolve 400', () => {
  const app = criarApp({ relogio: RELOGIO_FIXO });

  const res = app.tratarRequisicao({
    method: 'POST',
    url: '/agendamentos',
    rawBody: JSON.stringify({ petSitter: 'carla' })
  });

  assert.equal(res.status, 400);
  assert.match(res.body.erro, /obrigatórios/i);
});
