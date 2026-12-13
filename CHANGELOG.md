# Histórico de versões — Organiza+ IFAP

## V1.3.1
- **Trocar senha** (Perfil > Trocar senha): valida a senha atual, mínimo de 6 caracteres, confirmação igual e nova senha diferente; opção de mostrar/ocultar. Não altera nenhum outro dado.
- **Apagar conta** (Perfil > Zona de risco): aviso, senha atual e confirmação final; remove apenas os dados da própria conta (perfil, tarefas, eventos, XP, medalhas, missões, preferências e ranking) e encerra a sessão. Outras contas permanecem intactas.
- A conta demonstrativa não pode ter a senha trocada nem ser apagada.
- Se a conta for apagada em outra aba, a sessão aberta é encerrada.
- **Limitações:** as contas e senhas ficam no `localStorage` do navegador, sem criptografia e sem servidor. Não há recuperação de senha, e a exclusão vale só para este navegador.
- Cache do PWA: `organiza-ifap-v5`.

## V1.3
- **XP imediato:** removido o tempo mínimo (15/30/60 min) para ganhar XP. Fácil 10, média 20, difícil 30, +5 de pontualidade, limite de 100 XP/dia, XP uma única vez por tarefa (reabrir não repete).
- **Migração de dados da V1.2:** tarefas que foram concluídas sem XP por causa do intervalo mínimo recebem o XP devido uma única vez (`dataVersion` 13), respeitando o limite de 100 XP no dia da conclusão. Nada é apagado.
- Versão exibida atualizada; cache do PWA renovado (`organiza-ifap-v4`).

## V1.2
- Ranking da Jornada local (semanal, mensal, geral). Veja `RANKING.md`.

## V1.1
- Correções gerais (missões, eventos, imagens, lembretes, acessibilidade).
