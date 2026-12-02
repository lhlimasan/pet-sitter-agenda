# SPEC-001 · Agendar visita de Pet Sitter

## Problema
Tutores agendam visitas de cuidado para seus pets por WhatsApp, gerando conflitos de horário na agenda dos pet sitters e registros com datas erradas no passado.

## Quem usa
Tutores de pets e equipe de atendimento que cadastra visitas para os pet sitters.

## Critérios de aceite
- **CA-1 (implementado):** Dado um pet sitter livre, quando agendo uma visita válida (`petSitter`, `tutor`, `pet`, `inicio`, `fim` com `fim > inicio`), então a visita é criada com status `201` e `status: "ativo"`.
- **CA-2 (pendente — Lab 3):** Dado um agendamento ativo das 14h às 16h para o pet sitter `"carla"`, quando outro pedido tenta agendar `"carla"` em horário que sobrepõe (parcialmente ou totalmente por dentro), então recebe status `409` com mensagem explicando o conflito.
  - **Casos de borda explícitos do CA-2:**
    - Horário encostado (ex.: 14h–16h e 16h–18h) **NÃO é conflito** e deve ser aceito (`201`).
    - Mesmo horário para **outro pet sitter** (ex.: `"lucas"`) **NÃO é conflito** e deve ser aceito (`201`).
- **CA-3 (pendente — Lab 1):** Agendamento cuja data/hora de `inicio` está no passado (`inicio < agora`) é recusado com status `400`.
  - **Caso de borda explícito do CA-3:** Agendamento começando **exatamente agora** (`inicio === agora`) é **aceito** (`201`).

## Fora de escopo
- Pagamento, cobrança e reembolso.
- Notificação por WhatsApp ou e-mail.
- Visitas recorrentes (semanais/mensais).
- Avaliação ou cadastro completo de endereço do tutor.

## Riscos e perguntas em aberto
- Fuso horário: todas as datas devem ser enviadas em formato ISO 8601 com fuso (ex.: `-03:00` ou `Z`).
- Quem pode cancelar um agendamento já criado? *(Tratado na futura SPEC-002.)*
