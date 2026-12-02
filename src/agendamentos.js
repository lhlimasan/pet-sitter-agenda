export function criarServicoAgendamentos({ relogio = () => new Date() } = {}) {
  const agendamentos = [];
  let proximoId = 1;

  function listar({ petSitter } = {}) {
    if (!petSitter) {
      return agendamentos.map((item) => ({ ...item }));
    }
    return agendamentos
      .filter((item) => item.petSitter === petSitter)
      .map((item) => ({ ...item }));
  }

  function agendar(entrada) {
    const { petSitter, tutor, pet, inicio, fim } = entrada || {};

    if (!petSitter || !tutor || !pet || !inicio || !fim) {
      return {
        status: 400,
        erro: 'Campos obrigatórios: petSitter, tutor, pet, inicio e fim.'
      };
    }

    const dataInicio = new Date(inicio);
    const dataFim = new Date(fim);

    if (Number.isNaN(dataInicio.getTime()) || Number.isNaN(dataFim.getTime())) {
      return {
        status: 400,
        erro: 'Datas inicio e fim devem estar em formato ISO válido.'
      };
    }

    if (dataFim <= dataInicio) {
      return {
        status: 400,
        erro: 'O horário de fim deve ser posterior ao horário de início.'
      };
    }

    // TODO (Lab 1 - CA-3 da SPEC-001): recusar agendamento no passado (inicio < agora)
    // TODO (Lab 3 - CA-2 da SPEC-001): recusar conflito de horário para o mesmo petSitter (409)

    const novo = {
      id: proximoId++,
      petSitter,
      tutor,
      pet,
      inicio: dataInicio.toISOString(),
      fim: dataFim.toISOString(),
      status: 'ativo'
    };

    agendamentos.push(novo);
    return { status: 201, dados: { ...novo } };
  }

  // Referência ao relógio fica disponível para os próximos labs (CA-3)
  function agora() {
    return relogio();
  }

  return { listar, agendar, agora };
}
