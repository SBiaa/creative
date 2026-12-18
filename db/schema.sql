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

-- ── Fase 2: catálogo, pedidos e comissões ──────────────────────────────
-- Valores em centavos (inteiros) para não ter erro de arredondamento.

create table if not exists produto (
  id          uuid primary key default gen_random_uuid(),
  categoria   text not null,
  nome        text not null,
  imagem      text,
  preco       integer not null default 0 check (preco >= 0),
  ativo       boolean not null default false,
  ordem       integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Configuração de cada revendedor(a). "modelo" já prevê a margem própria
-- no futuro; por enquanto só 'comissao' é usado.
create table if not exists revendedor (
  user_id       text primary key references "user"(id) on delete cascade,
  comissao_pct  numeric(5,2) not null default 20 check (comissao_pct between 0 and 100),
  modelo        text not null default 'comissao' check (modelo in ('comissao', 'margem')),
  updated_at    timestamptz not null default now()
);

-- Um pagamento de comissão quita vários pedidos entregues de uma vez.
create table if not exists comissao_pagamento (
  id             uuid primary key default gen_random_uuid(),
  revendedor_id  text not null references "user"(id) on delete cascade,
  valor          integer not null check (valor >= 0),
  pago_em        date not null default current_date,
  observacao     text,
  criado_por     text references "user"(id) on delete set null,
  created_at     timestamptz not null default now()
);

create table if not exists pedido (
  id               uuid primary key default gen_random_uuid(),
  numero           bigserial unique,
  revendedor_id    text not null references "user"(id) on delete cascade,
  cliente_nome     text not null,
  cliente_contato  text,
  observacoes      text,
  status           text not null default 'recebido'
                   check (status in ('recebido', 'em_producao', 'pronto', 'entregue', 'cancelado')),
  total            integer not null default 0,
  comissao_pct     numeric(5,2) not null,
  comissao         integer not null default 0,
  entregue_em      timestamptz,
  pagamento_id     uuid references comissao_pagamento(id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists pedido_revendedor_idx on pedido (revendedor_id, created_at desc);
create index if not exists pedido_status_idx on pedido (status, created_at desc);

create table if not exists pedido_item (
  id          uuid primary key default gen_random_uuid(),
  pedido_id   uuid not null references pedido(id) on delete cascade,
  produto_id  uuid references produto(id) on delete set null,
  descricao   text not null,
  preco       integer not null,
  quantidade  integer not null check (quantidade between 1 and 999)
);

create index if not exists pedido_item_pedido_idx on pedido_item (pedido_id);

-- Catálogo inicial (os modelos da vitrine do /revenda), sem preço e
-- desativado: a equipe define o preço e ativa no painel.
insert into produto (categoria, nome, imagem, ordem)
select * from (values
  ('Canecas', 'Clássica', '/revenda/caneca-classica.jpg', 10),
  ('Canecas', 'De chopp', '/revenda/caneca-chopp.jpg', 11),
  ('Canecas', 'Com colher', '/revenda/caneca-colher.jpg', 12),
  ('Canecas', 'Coração', '/revenda/caneca-coracao.jpg', 13),
  ('Canecas', 'De alumínio', '/revenda/caneca-aluminio.jpg', 14),
  ('Almofadas', 'Quadrada 20×20', '/revenda/almofada-quadrada.jpg', 20),
  ('Almofadas', 'Quadrada 30×30', '/revenda/almofada-quadrada.jpg', 21),
  ('Almofadas', 'Retangular 20×30', '/revenda/almofada-retangular.jpg', 22),
  ('Almofadas', 'Coração 35×30', '/revenda/almofada-coracao.jpg', 23),
  ('Chaveiros', 'Almofadinha', '/revenda/chaveiro-almofadinha.png', 30),
  ('Chinelos', 'Azul royal', '/revenda/chinelo-azul.jpg', 40),
  ('Chinelos', 'Vermelho', '/revenda/chinelo-vermelho.jpg', 41),
  ('Chinelos', 'Pink', '/revenda/chinelo-pink.jpg', 42),
  ('Chinelos', 'Amarelo', '/revenda/chinelo-amarelo.jpg', 43),
  ('Squeezes', 'Com tampa e mosquetão', '/revenda/squeeze-mosquetao.jpg', 50),
  ('Squeezes', 'Opções de tampa', '/revenda/squeeze-tampas.jpg', 51)
) as v(categoria, nome, imagem, ordem)
where not exists (select 1 from produto);

-- ── Fase 3: arquivos, avisos e mensagens ──────────────────────────────

-- Os arquivos ficam no Vercel Blob (privado); aqui só o registro.
create table if not exists arquivo (
  id            uuid primary key default gen_random_uuid(),
  titulo        text not null,
  descricao     text,
  categoria     text not null default 'outros'
                check (categoria in ('catalogo', 'divulgacao', 'outros')),
  pathname      text not null unique,
  nome_arquivo  text not null,
  tamanho       bigint not null default 0,
  tipo          text,
  criado_por    text references "user"(id) on delete set null,
  created_at    timestamptz not null default now()
);

create index if not exists arquivo_categoria_idx on arquivo (categoria, created_at desc);

create table if not exists aviso (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  texto       text not null,
  fixado      boolean not null default false,
  autor_id    text references "user"(id) on delete set null,
  created_at  timestamptz not null default now()
);

-- Dúvidas, sugestões e ideias: uma conversa por assunto.
create table if not exists conversa (
  id             uuid primary key default gen_random_uuid(),
  revendedor_id  text not null references "user"(id) on delete cascade,
  tipo           text not null check (tipo in ('duvida', 'sugestao', 'ideia')),
  assunto        text not null,
  status         text not null default 'aberta' check (status in ('aberta', 'respondida', 'fechada')),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists conversa_revendedor_idx on conversa (revendedor_id, updated_at desc);
create index if not exists conversa_status_idx on conversa (status, updated_at desc);

create table if not exists conversa_mensagem (
  id           uuid primary key default gen_random_uuid(),
  conversa_id  uuid not null references conversa(id) on delete cascade,
  autor_id     text references "user"(id) on delete set null,
  da_equipe    boolean not null default false,
  texto        text not null,
  created_at   timestamptz not null default now()
);

create index if not exists conversa_mensagem_idx on conversa_mensagem (conversa_id, created_at);

-- Até quando cada pessoa já viu algo ('avisos', 'conversa:<id>'), para
-- mostrar o que é novo.
create table if not exists leitura (
  user_id  text not null references "user"(id) on delete cascade,
  chave    text not null,
  lido_em  timestamptz not null default now(),
  primary key (user_id, chave)
);

-- ── Fase 4: blog ──────────────────────────────────────────────────────
-- publico: 'publico' aparece em /blog; 'revendedores' só no painel.
-- O conteúdo é HTML já limpo (sanitize-html) quando é salvo.
create table if not exists post (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  titulo        text not null,
  resumo        text,
  capa          text,
  conteudo      text not null default '',
  publico       text not null default 'publico' check (publico in ('publico', 'revendedores')),
  status        text not null default 'rascunho' check (status in ('rascunho', 'publicado')),
  publicado_em  timestamptz,
  autor_id      text references "user"(id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists post_lista_idx on post (publico, status, publicado_em desc);
