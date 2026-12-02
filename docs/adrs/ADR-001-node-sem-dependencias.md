# ADR-001 · Usar Node.js 20+ sem dependências externas no projeto-modelo

- **Data:** 2026-11-30
- **Status:** Aceito

## Contexto
Precisamos de uma API web simples e testável para praticar Engenharia de Software e IA Agêntica em máquinas Windows (PowerShell) de uma turma de 4 desenvolvedores, inclusive em cenários sem internet ou com tempo curto de aula (1h30).

## Opções consideradas
1. **Node.js 20+ puro (`node:http`, `node:test`, `node:assert/strict`) — escolhida.**
2. Express + Jest/Vitest (via `npm install`).
3. FastAPI + Pytest em Python.

## Decisão
Adotamos **Node.js 20+ sem dependências externas**.

## Consequências
- **Positivas:** zero `npm install`, zero vulnerabilidades de pacotes de terceiros, roda 100% offline, suíte de testes executa em menos de 1 segundo e todo o código é transparente para leitura.
- **Trade-offs:** roteamento HTTP é escrito manualmente em `src/app.js` (aceitável para o tamanho didático da API) e persistência inicial é em memória.
