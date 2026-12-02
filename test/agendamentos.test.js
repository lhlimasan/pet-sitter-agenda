import test from 'node:test';
import assert from 'node:assert/strict';
import { criarServicoAgendamentos } from '../src/agendamentos.js';

const RELOGIO_FIXO = () => new Date('2026-12-01T10:00:00-03:00');

test('CA-1: cria agendamento válido quando pet sitter está livre', () => {
  const servico = criarServicoAgendamentos({ relogio: RELOGIO_FIXO });

  const resultado = servico.agendar({
    petSitter: 'carla',
    tutor: 'joao',
    pet: 'Thor',
    inicio: '2026-12-01T14:00:00-03:00',
    fim: '2026-12-01T16:00:00-03:00'
  });

  assert.equal(resultado.status, 201);
  assert.equal(resultado.dados.id, 1);
  assert.equal(resultado.dados.petSitter, 'carla');
  assert.equal(resultado.dados.status, 'ativo');
});

test('CA-1: lista agendamentos cadastrados', () => {
  const servico = criarServicoAgendamentos({ relogio: RELOGIO_FIXO });

  servico.agendar({
    petSitter: 'carla',
    tutor: 'joao',
    pet: 'Thor',
    inicio: '2026-12-01T14:00:00-03:00',
    fim: '2026-12-01T16:00:00-03:00'
  });

  const lista = servico.listar();
  assert.equal(lista.length, 1);
  assert.equal(lista[0].pet, 'Thor');
});

test('Validação: recusa pedido sem campos obrigatórios com 400', () => {
  const servico = criarServicoAgendamentos({ relogio: RELOGIO_FIXO });

  const resultado = servico.agendar({
    petSitter: 'carla',
    tutor: 'joao'
  });

  assert.equal(resultado.status, 400);
  assert.match(resultado.erro, /obrigatórios/i);
});

test('Validação: recusa horário de fim igual ou anterior ao início com 400', () => {
  const servico = criarServicoAgendamentos({ relogio: RELOGIO_FIXO });

  const resultado = servico.agendar({
    petSitter: 'carla',
    tutor: 'joao',
    pet: 'Luna',
    inicio: '2026-12-01T16:00:00-03:00',
    fim: '2026-12-01T14:00:00-03:00'
  });

  assert.equal(resultado.status, 400);
  assert.match(resultado.erro, /posterior/i);
});
