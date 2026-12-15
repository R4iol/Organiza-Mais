# Histórico de versões — Organiza+ IFAP

## V1.3.2 (correções finais, cache `organiza-ifap-v7`)
- Corrigida a imagem do mascote na tela de login (`assets/axolote.jpeg`).
- Substituídos por ícones Lucide os símbolos ▤ ▦ ◷ ✦ e os avatares provisórios ✿ (agora `user-round`).
- **Disciplinas:** botão "Gerenciar" na tela de tarefas. Disciplinas personalizadas podem ser criadas, renomeadas (atualiza as tarefas) e removidas (as tarefas nunca são apagadas: vão para "Sem disciplina" ou outra disciplina escolhida). As 10 padrão não podem ser renomeadas/removidas.
- **Notificações:** ao "Limpar", avisos de prazo/evento que continuarem válidos voltam no dia seguinte (uma vez por dia, sem duplicar); "Restaurar avisos" os traz de volta na hora. Conquistas não se repetem.
- **Eventos com data final opcional** (`endDate`); eventos antigos de uma data continuam iguais. Aparecem em todos os dias do período no calendário, na agenda e nos avisos.

- **Ícones:** sprite SVG Lucide embutido no `index.html` (funciona offline) na navegação, cabeçalho, menu do perfil, botões de adicionar/editar/apagar/fechar. Emojis das medalhas e de mensagens foram mantidos por serem decorativos.
- **Mascote:** o ícone roxo (`icon.svg`) foi removido; o axolote (`assets/axolote.jpeg`) gerou PNGs 32/180/192/512 e uma versão maskable para favicon, cabeçalho e PWA (`manifest.json`).
- **Calendário** mensal (Início > Calendário): navegação por mês, dia atual, marcadores (pendente, concluída, atrasada, evento), lista do dia e edição pelos próprios cartões. Datas em texto AAAA-MM-DD, sem conversão de fuso.
- **Disciplinas:** lista padrão (10 disciplinas) + nomes digitados pelo estudante; filtro por disciplina, filtro "Atrasadas" e resumo por disciplina. Tarefas antigas sem disciplina aparecem como "Sem disciplina". **Ainda não há tela para renomear/remover disciplinas.**
- **Central de notificações** (sino do cabeçalho): atrasadas, vencendo hoje, prazo em até 2 dias, eventos em até 3 dias e conquistas; lida/não lida, abrir atividade, marcar todas e limpar; sem duplicatas; respeita "lembretes" do perfil. **Os avisos só são verificados com o app aberto.**
- **Jornada:** XP da semana e do mês, concluídas, pendentes, atrasadas, conquistas e gráfico dos últimos 14 dias (dados reais; histórico diário existe só a partir da V1.2).
- **Service Worker:** cache `organiza-ifap-v6`; a ativação apaga só caches com o prefixo `organiza-ifap-`; offline não devolve mais `index.html` para CSS/JS/imagens (responde 503 com mensagem).
- Foco visível para teclado e nomes acessíveis nos botões com ícone.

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
