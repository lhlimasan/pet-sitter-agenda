---
name: escrever-teste
description: >-
  Use esta skill ao escrever ou atualizar testes automatizados em Node.js (node:test)
  no projeto pet-sitter-agenda, sempre ligando cada teste ao critério de aceite (CA-#) da SPEC.
---

# Skill: Escrever Teste Ligado à SPEC

1. Leia o critério (`CA-#`) na SPEC correspondente em `docs/specs/`.
2. Identifique explicitamente os casos de borda citados na SPEC (ex.: "exatamente agora", "horário encostado", "outro pet sitter").
3. Escreva testes usando `node:test` e `node:assert/strict`, com o nome do teste começando pelo código do critério (ex.: `CA-2: recusa sobreposição parcial para o mesmo pet sitter`).
4. Injete um relógio determinístico (`relogio: () => new Date(...)`) sempre que a regra depender da data/hora atual.
5. Rode `npm test` e confirme que os novos testes de regra **falham (vermelho)** antes de editar `src/`.
6. **Nunca** afrouxe asserções de testes existentes para fazer a suíte passar.
