-- DropShip Store — initial schema
-- Run via: supabase db push  (or paste into Supabase SQL editor)

create extension if not exists "pgcrypto";

-- ─── orders ──────────────────────────────────────────────────────────────────

create type order_status as enum ('pending', 'paid', 'fulfilling', 'shipped', 'cancelled');

create table if not exists orders (
  id                    uuid primary key default gen_random_uuid(),
  stripe_session_id     text unique not null,
  stripe_payment_intent text,
  status                order_status not null default 'pending',
  customer_email        text not null,
  customer_name         text,
  shipping_address      jsonb,
  items                 jsonb not null default '[]',
  subtotal              integer not null,   -- cents
  shipping              integer not null default 0,
  total                 integer not null,   -- cents
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);

create index if not exists orders_stripe_session_id_idx on orders (stripe_session_id);
create index if not exists orders_customer_email_idx on orders (customer_email);
create index if not exists orders_status_idx on orders (status);

-- ─── supplier_orders ─────────────────────────────────────────────────────────

create type supplier_order_status as enum ('pending', 'processing', 'shipped', 'error');

create table if not exists supplier_orders (
  id                uuid primary key default gen_random_uuid(),
  order_id          uuid not null references orders (id) on delete cascade,
  supplier          text not null default 'cj',
  supplier_order_id text,
  status            supplier_order_status not null default 'pending',
  items             jsonb not null default '[]',
  error             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index if not exists supplier_orders_order_id_idx on supplier_orders (order_id);

-- ─── updated_at trigger ──────────────────────────────────────────────────────

create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger orders_updated_at
  before update on orders
  for each row execute function set_updated_at();

create trigger supplier_orders_updated_at
  before update on supplier_orders
  for each row execute function set_updated_at();

-- ─── RLS ─────────────────────────────────────────────────────────────────────
-- Orders are created/read server-side only (service role key bypasses RLS).
-- Anon users have no direct access.

alter table orders enable row level security;
alter table supplier_orders enable row level security;

-- Service role key bypasses all RLS — no policies needed for server access.
-- Add policies here if you want authenticated customer order history later.
