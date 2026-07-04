-- Esquema do banco de dados: Queijos & Vinhos - Pastoral Familiar
-- Rodar este script no SQL Editor do Supabase (Project > SQL Editor > New query)

create table if not exists participants (
  id bigint generated always as identity primary key,
  nome text not null,
  whatsapp text not null,
  email text,
  observacao text,
  criado_em timestamptz not null default now()
);

create table if not exists raffle_numbers (
  numero int primary key,                 -- 1 a 200
  status text not null default 'disponivel'
    check (status in ('disponivel', 'reservado', 'pago')),
  participant_id bigint references participants(id) on delete set null,
  reserved_at timestamptz,
  ganhador boolean not null default false -- true se já foi sorteado (modo "sai da base")
);

create table if not exists payments (
  id bigint generated always as identity primary key,
  participant_id bigint not null references participants(id) on delete cascade,
  numeros int[] not null,                 -- lista de números deste pagamento
  valor numeric(10,2) not null,
  status text not null default 'aguardando'
    check (status in ('aguardando', 'avisado', 'pago', 'cancelado')),
  comprovante_url text,
  avisado_em timestamptz,
  confirmado_em timestamptz,
  criado_em timestamptz not null default now()
);

create table if not exists prizes (
  id bigint generated always as identity primary key,
  nome text not null,
  criado_em timestamptz not null default now()
);

create table if not exists draws (
  id bigint generated always as identity primary key,
  prize_id bigint not null references prizes(id) on delete cascade,
  numero_sorteado int not null,
  ganhador_nome text,
  ganhador_whatsapp text,
  criado_em timestamptz not null default now()
);

-- Popula a cartela de 001 a 200 (rodar uma única vez)
insert into raffle_numbers (numero, status)
select generate_series(1, 200), 'disponivel'
on conflict (numero) do nothing;

-- Row Level Security: bloqueia acesso direto do browser.
-- Todas as operações passam pelas API routes do Next.js, que usam a
-- service_role key (com privilégios administrativos) no servidor.
alter table participants enable row level security;
alter table raffle_numbers enable row level security;
alter table payments enable row level security;
alter table prizes enable row level security;
alter table draws enable row level security;

-- Permite apenas leitura pública da tabela raffle_numbers (para a grade de números),
-- sem expor dados de participantes.
create policy "leitura publica de numeros" on raffle_numbers
  for select using (true);

-- Nenhuma outra política é criada: sem policy = sem acesso pelo anon key,
-- exceto a rota acima. Toda escrita e leitura de dados sensíveis (participantes,
-- pagamentos, sorteios) só é possível via service_role key, usada apenas nas
-- API routes do servidor (nunca exposta ao navegador).
