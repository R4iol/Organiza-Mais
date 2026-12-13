# Ranking da Jornada — V1.2

**Estado real: funcional apenas localmente.** O ranking compara as contas cadastradas no mesmo navegador/dispositivo. Ele NÃO é compartilhado entre aparelhos, porque não há servidor nem credenciais configurados.

## Como usar
1. Abra `index.html` (ou publique no GitHub Pages) e crie contas em "Criar conta".
2. Toque em **Ranking** na barra inferior e escolha Semanal, Mensal ou Geral.
3. A conta demonstrativa só aparece se "Mostrar conta demonstrativa" estiver marcado (desligado por padrão).

## Regras
- O XP vem do sistema existente (`addXP` em `app.js`); cada ganho é registrado por dia em `xpByDay`, base dos rankings semanal (segunda a domingo) e mensal. O geral usa o XP total.
- Desempate: mais XP, depois mais tarefas válidas no período, depois mais tarefas no prazo. Persistindo o empate, a posição é compartilhada.
- Usuários antigos começam com histórico diário vazio: o XP deles conta no geral, mas não nos rankings semanal/mensal anteriores à V1.2.

## Ranking compartilhado (pendente)
`ranking.js` isola o acesso aos dados em `RankingStore`. Para compartilhar entre estudantes é preciso um banco externo com autenticação (sugestão: Supabase). Em `supabase/schema.sql` há uma tabela com regras RLS (cada aluno só grava a própria linha). Falta implementar, no app, o login pelo Supabase Auth e a sincronização; `config.js` está vazio de propósito. Não coloque chaves secretas no código do navegador.

**Limite de segurança:** no modo local, qualquer pessoa pode editar o `localStorage` e alterar o XP. Para um ranking confiável, o servidor precisa guardar as tarefas e conceder o XP.
