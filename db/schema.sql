-- Tabelas próprias da !Creative. As tabelas de login (user, session,
-- account, verification) são criadas pelo Better Auth em scripts/migrar.ts.

create table if not exists cadastro_revenda (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null,
  whatsapp    text not null,
  cidade      text not null,
  email       text,
  origem      text not null default 'revenda',
  status      text not null default 'novo'
              check (status in ('novo', 'contatado', 'aprovado', 'recusado')),
  notas       text,
  user_id     text references "user"(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists cadastro_revenda_status_idx
  on cadastro_revenda (status, created_at desc);
