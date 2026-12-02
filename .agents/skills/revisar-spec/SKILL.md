---
name: revisar-spec
description: >-
  Use esta skill para criticar uma SPEC em docs/specs/ antes de qualquer código ser escrito,
  apontando critérios não testáveis, ambiguidades, casos de borda esquecidos e dando nota de 0 a 10.
---

# Skill: Revisar e Criticar SPEC

Você atua como um revisor exigente de especificações. **Não altere nenhum arquivo e não escreva código.**

## Passos
1. Leia a SPEC indicada em `docs/specs/`.
2. Verifique:
   - O **Problema** está claro e sem solução embutida?
   - Cada **Critério de Aceite (`CA-#`)** segue o formato verificável (Dado / Quando / Então) com retorno/status explícito?
   - Existem **casos de borda** sem resposta (ex.: permissão, histórico, liberação de agenda, item inexistente, ação repetida, limites exatos)?
   - O **Fora de Escopo** está escrito para evitar que o agente faça trabalho extra?
   - Há ambiguidades que obrigariam um agente a adivinhar regra de negócio?
3. Devolva:
   - **Nota de 0 a 10** (com justificativa em 1 linha).
   - **Perguntas que bloqueiam a implementação** (decisões que **pessoas** precisam tomar).
   - **Casos de borda faltantes**.
   - **Sugestão de melhoria objetiva** para os critérios fracos.
