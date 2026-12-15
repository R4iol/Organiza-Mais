-- Esquema preparado para o ranking compartilhado (Supabase). NÃO está ligado ao app na V1.2.
create table public.ranking_scores(
  user_id uuid primary key references auth.users on delete cascade,
  username text not null unique, photo_url text,
  xp_total int not null default 0 check(xp_total>=0),
  xp_by_day jsonb not null default '{}', tasks_done int not null default 0 check(tasks_done>=0),
  tasks_punctual int not null default 0 check(tasks_punctual>=0), updated_at timestamptz default now());
alter table public.ranking_scores enable row level security;
create policy "leitura" on public.ranking_scores for select to authenticated using(true);
create policy "insere o próprio" on public.ranking_scores for insert to authenticated with check(auth.uid()=user_id);
create policy "altera o próprio" on public.ranking_scores for update to authenticated using(auth.uid()=user_id);
-- Atenção: com o XP calculado no app, o próprio aluno ainda consegue forjar a sua pontuação.
-- Integridade real exige guardar as tarefas no servidor e conceder XP por função (RPC/Edge Function).
