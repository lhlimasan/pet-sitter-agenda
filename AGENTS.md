# AGENTS.md — Projeto `pet-sitter-agenda`

Este é o repositório do sistema de agendamento de visitas para Pet Sitters (**Patas em Casa / `pet-sitter-agenda`**). Todo agente (`agy`, Gemini CLI, Copilot ou outro) e toda pessoa da dupla deve seguir estas regras.

## Stack e Comandos
- **Runtime:** Node.js 20+ (ES Modules, **zero dependências externas** — use apenas módulos nativos `node:*`).
- **Subir servidor:** `npm start` (porta `3000` por padrão ou `PORT`).
- **Rodar testes:** `npm test` (`node --test`).
- **Ativar hooks Git:** `npm run hooks:git`.
- **Ambiente padrão:** Windows PowerShell.

## Estrutura do Projeto
- `src/agendamentos.js` — Regras de negócio puras (agendamento, validações, relógio injetável para testes).
- `src/app.js` — Rotas HTTP (`node:http`).
- `src/server.js` — Inicialização do servidor.
- `test/` — Suíte automatizada (`agendamentos.test.js`, `app.test.js`, `bloqueia-segredo.test.js`).
- `docs/specs/` — Especificações oficiais (`SPEC-###.md`). **Nenhuma funcionalidade entra sem SPEC.**
- `docs/adrs/` — Registros de Decisão de Arquitetura (ADRs).
- `docs/licoes/` — Lições de erros reais (`L-##.md`) que viram regra no fluxo.
- `.agents/` — Customizações do Antigravity (`hooks.json` e `skills/`).
- `diario/DIARIO.md` — Diário de bordo da dupla.

## Fluxo Obrigatório (SPEC → Plano → Vermelho → Verde → Revisão → Commit)
1. Leia a SPEC correspondente em `docs/specs/` antes de propor qualquer mudança.
2. Proponha o plano e os testes antes de editar código (use `/planning` no `agy`).
3. Escreva o teste ligado ao critério (`CA-#`) e **mostre-o falhando (vermelho)** antes de implementar.
4. Implemente o **mínimo necessário** para a suíte inteira (`npm test`) ficar verde.
5. Acione o papel `papel-revisor` com contexto limpo contra a SPEC antes do commit/PR.

## Nunca Faça (Regras Inegociáveis)
- **NUNCA** instale pacotes npm externos sem ADR aprovado pela dupla.
- **NUNCA** afrouxe, comente ou apague um teste para fazer o build passar.
- **NUNCA** escreva chaves de API, senhas, tokens ou arquivos `.env` no código ou commits.
- **NUNCA** decida regras de negócio ambíguas por conta própria — pergunte às pessoas e aguarde a decisão escrita na SPEC.
- **NUNCA** altere código fora do escopo pedido na SPEC da tarefa atual.
- **NUNCA** declare uma tarefa "pronta" sem executar `npm test` e mostrar a saída real.
