# pet-sitter-agenda

API HTTP de agendamento de visitas para **Pet Sitters** (*Patas em Casa*), construída em **Node.js 20+ com zero dependências externas** (`node:http`, `node:test`, `node:assert/strict`).

Este repositório é o projeto-modelo prático do curso **Engenharia de Software na Era Agêntica** (*Projetar, provar e operar software com IA*), projetado para exercitar especificações executáveis (**SPEC**), registros de decisão (**ADR**), **TDD**, revisão independente com agentes, guardrails de segurança (**hooks**) e integração contínua (**GitHub Actions**).

---

## Pré-requisitos

- **Node.js 20+** (`node -v`) — ES Modules nativo e runner `node --test`
- **Git** (`git --version`)
- **Windows PowerShell** (ambiente padrão dos comandos abaixo; equivalentes Unix incluídos como nota)
- **Antigravity CLI (`agy`)** *(opcional, utilizado nos fluxos de trabalho com skills e hooks)*

---

## Início Rápido (Windows PowerShell)

```powershell
# 1. Clonar o repositório
git clone https://github.com/lhlimasan/pet-sitter-agenda.git
Set-Location pet-sitter-agenda

# 2. Validar a suíte de testes inicial (10 testes verdes, sem npm install)
npm test

# 3. Ativar o hook de pre-commit do Git (bloqueia segredos e roda os testes antes do commit)
npm run hooks:git

# 4. Iniciar o servidor HTTP (porta 3000 por padrão ou variável PORT)
npm start
```

### Testando a API localmente

Com o servidor rodando, abra outro terminal PowerShell e execute:

**Verificar saúde da API:**
```powershell
Invoke-RestMethod -Uri http://localhost:3000/health
```

**Criar um agendamento:**
```powershell
Invoke-RestMethod -Method Post `
  -Uri http://localhost:3000/agendamentos `
  -ContentType "application/json" `
  -Body '{"petSitter":"carla","tutor":"joao","pet":"Thor","inicio":"2026-12-10T14:00:00-03:00","fim":"2026-12-10T16:00:00-03:00"}'
```

**Listar todos os agendamentos (ou filtrar por `petSitter`):**
```powershell
Invoke-RestMethod -Uri http://localhost:3000/agendamentos
Invoke-RestMethod -Uri "http://localhost:3000/agendamentos?petSitter=carla"
```

> **Nota (macOS/Linux):** utilize `curl`:
> ```bash
> curl -X POST http://localhost:3000/agendamentos \
>   -H "Content-Type: application/json" \
>   -d '{"petSitter":"carla","tutor":"joao","pet":"Thor","inicio":"2026-12-10T14:00:00-03:00","fim":"2026-12-10T16:00:00-03:00"}'
> ```

---

## Endpoints da API

| Método | Rota | Descrição | Respostas |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Verifica se o serviço está ativo | `200 OK` |
| `GET` | `/agendamentos` | Lista agendamentos (aceita query `?petSitter=<nome>`) | `200 OK` |
| `POST` | `/agendamentos` | Cria um novo agendamento de visita | `201 Created`, `400 Bad Request` |

### Exemplo de corpo (`POST /agendamentos`)

```json
{
  "petSitter": "carla",
  "tutor": "joao",
  "pet": "Thor",
  "inicio": "2026-12-10T14:00:00-03:00",
  "fim": "2026-12-10T16:00:00-03:00"
}
```

**Resposta (`201 Created`):**

```json
{
  "id": 1,
  "petSitter": "carla",
  "tutor": "joao",
  "pet": "Thor",
  "inicio": "2026-12-10T17:00:00.000Z",
  "fim": "2026-12-10T19:00:00.000Z",
  "status": "ativo"
}
```

> Todas as datas devem ser informadas em formato **ISO 8601 com fuso horário** (ex.: `-03:00` ou `Z`) e `fim` deve ser posterior a `inicio`.

---

## Estrutura do Repositório

```text
pet-sitter-agenda/
├── .agents/
│   ├── hooks.json                  # Hook PreToolUse do Antigravity (bloqueia gravação de segredos)
│   └── skills/                     # Papéis e procedimentos da mini-fábrica
│       ├── revisar-spec/           # Audita ambiguidades e casos de borda na SPEC
│       ├── papel-planejador/       # Propõe plano por critério (CA-#) sem editar código
│       ├── escrever-teste/         # Cria testes em node:test ligados aos critérios da SPEC
│       ├── papel-construtor/       # Executa TDD (vermelho -> código mínimo -> verde)
│       └── papel-revisor/          # Revisão independente com contexto limpo (APROVADO/BLOQUEADO)
├── .githooks/
│   └── pre-commit                  # Verifica segredos e roda npm test antes de cada commit
├── .github/workflows/
│   ├── ci.yml                      # Pipeline de testes em Node.js 20 (push e PR na main)
│   └── revisao-ia.yml              # Template de revisão automatizada em Pull Requests
├── diario/
│   └── DIARIO.md                   # Diário de bordo da dupla (prompts, erros, decisões e lições)
├── docs/
│   ├── adrs/                       # Registros de Decisão de Arquitetura (ADR-001)
│   ├── licoes/                     # Lições aprendidas a partir de erros reais (_modelo-licao.md)
│   ├── specs/                      # Especificações funcionais (SPEC-001 e _modelo-spec.md)
│   └── fluxo-exemplo.yaml          # Definição declarativa do fluxo da mini-fábrica
├── scripts/
│   ├── bloqueia-segredo.js         # Detector de chaves, tokens e arquivos .env (hook + pre-commit)
│   └── instalar-hooks.js           # Configura core.hooksPath para .githooks
├── src/
│   ├── agendamentos.js             # Regras de negócio puras com relógio injetável
│   ├── app.js                      # Roteamento HTTP desacoplado do servidor (testável em memória)
│   └── server.js                   # Ponto de entrada HTTP
├── test/
│   ├── agendamentos.test.js        # Testes unitários das regras de agendamento
│   ├── app.test.js                 # Testes de contrato das rotas HTTP
│   └── bloqueia-segredo.test.js    # Testes dos guardrails de segurança
├── AGENTS.md                       # Regras oficiais do projeto (fonte única de verdade)
├── GEMINI.md                       # Apontamento de compatibilidade para AGENTS.md
└── package.json                    # Scripts npm e engine Node.js >= 20
```

---

## Fluxo de Trabalho (Mini-Fábrica)

Toda alteração no projeto segue o ciclo definido em [AGENTS.md](./AGENTS.md) e [docs/fluxo-exemplo.yaml](./docs/fluxo-exemplo.yaml):

1. **Especificação (`SPEC`)** — Nenhuma funcionalidade entra sem SPEC clara em `docs/specs/` (auditada com `revisar-spec`).
2. **Planejamento (`papel-planejador`)** — Levanta perguntas de negócio em aberto e propõe o plano por critério (`CA-#`), sem alterar código.
3. **Construção via TDD (`escrever-teste` + `papel-construtor`)** — Escreve o teste do critério, prova a falha (**vermelho**) e implementa o mínimo necessário até `npm test` ficar **verde**.
4. **Revisão Independente (`papel-revisor`)** — Audita `git diff`, critérios e execução real de `npm test` com contexto limpo, emitindo parecer `APROVADO` ou `BLOQUEADO`.
5. **Commit, PR e CI** — Commit validado por `.githooks/pre-commit` e Pull Request validado pelo GitHub Actions.
6. **Lições Aprendidas** — Erros relevantes viram registro em `docs/licoes/` e evoluem regras, skills ou hooks.

---

## Segurança, Guardrails e CI/CD

- **Bloqueio preventivo de segredos (`scripts/bloqueia-segredo.js`):**
  - Atua em tempo de escrita pelo agente via `.agents/hooks.json` (`PreToolUse` em `write_file|edit_file`).
  - Atua localmente no Git via `.githooks/pre-commit` (`--git`), bloqueando arquivos `.env` e credenciais hardcoded antes do commit.
- **Integração Contínua (`.github/workflows/ci.yml`):**
  - Executa `npm test` em Node.js 20 automaticamente em todo `push` e `pull_request` para a branch `main`.
- **Revisão Automatizada (`.github/workflows/revisao-ia.yml`):**
  - Workflow opcional para revisão de PRs contra as SPECs quando `GEMINI_API_KEY` estiver configurada no repositório.

---

## Mapa dos Critérios e Laboratórios

O código inicial entrega a base funcional com **10 testes verdes** e marca explicitamente os pontos de evolução da [SPEC-001](./docs/specs/SPEC-001-agendar-visita.md):

| Item | Status inicial | Onde praticar |
| :--- | :--- | :--- |
| **CA-1:** Criar e listar visitas válidas (`201` / `200`) | Implementado | Base inicial |
| **CA-3:** Recusar agendamento no passado (`400`, aceitando `inicio === agora`) | Pendente (`TODO` em `src/agendamentos.js`) | Lab 1 |
| **SPEC-002:** Especificar nova regra (ex.: cancelamento) e evoluir `AGENTS.md` / skills | Pendente | Lab 2 |
| **CA-2:** Recusar conflito de horário para o mesmo `petSitter` (`409`, permitindo horário encostado e outros pet sitters) + Hooks + CI | Pendente (`TODO` em `src/agendamentos.js`) | Lab 3 |
| **Mini-Fábrica e Lições:** Fluxo completo por papéis (`docs/fluxo.yaml`) e registros em `docs/licoes/` | Pendente | Lab 4 |

---

## Documentação de Referência

- [AGENTS.md](./AGENTS.md) — Convenções, fluxo obrigatório e regras inegociáveis do projeto.
- [docs/specs/SPEC-001-agendar-visita.md](./docs/specs/SPEC-001-agendar-visita.md) — Especificação oficial de agendamento de visitas.
- [docs/adrs/ADR-001-node-sem-dependencias.md](./docs/adrs/ADR-001-node-sem-dependencias.md) — Por que o projeto usa Node.js 20+ sem dependências externas.
- [docs/fluxo-exemplo.yaml](./docs/fluxo-exemplo.yaml) — Modelo declarativo do fluxo da mini-fábrica.
- [diario/DIARIO.md](./diario/DIARIO.md) — Template de Diário de Bordo da dupla.
