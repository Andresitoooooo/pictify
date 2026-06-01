-- Perfil extendido del usuario
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text,
  telefono text,
  created_at timestamptz default now()
);

-- Productos del catálogo
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  nombre text not null,
  descripcion text,
  tipo text not null check (tipo in ('print', 'polaroid', 'album')),
  activo boolean default true,
  created_at timestamptz default now()
);

-- Variantes (tamaños, packs, páginas)
create table if not exists product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  nombre text not null,
  precio_centavos int not null,
  dpi_objetivo int default 300,
  ancho_px int not null,
  alto_px int not null,
  dias_entrega_min int default 1,
  dias_entrega_max int default 2,
  created_at timestamptz default now()
);

-- Diseños creados por el usuario
create table if not exists designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  variant_id uuid references product_variants(id),
  canvas_json jsonb not null default '{}',
  source_image_paths text[] default '{}',
  preview_path text,
  created_at timestamptz default now()
);

-- Pedidos
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  estado text not null default 'pendiente_pago'
    check (estado in ('pendiente_pago','pagado','en_produccion','despachado','entregado','cancelado')),
  subtotal_centavos int not null,
  envio_centavos int not null,
  total_centavos int not null,
  envio_nombre text,
  envio_telefono text,
  envio_email text,
  envio_direccion text,
  envio_zona text,
  envio_referencia text,
  recurrente_checkout_id text,
  created_at timestamptz default now()
);

-- Items del pedido
create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  design_id uuid references designs(id),
  variant_id uuid references product_variants(id),
  cantidad int default 1,
  precio_unit_centavos int not null,
  print_ready_path text,
  created_at timestamptz default now()
);

-- RLS
alter table profiles enable row level security;
alter table designs enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- profiles: solo el propio usuario puede leer/editar
create policy "profiles_self" on profiles
  for all using (auth.uid() = id);

-- designs: solo el propio usuario
create policy "designs_self" on designs
  for all using (auth.uid() = user_id);

-- orders: solo el propio usuario (y admin via service role)
create policy "orders_self" on orders
  for all using (auth.uid() = user_id);

-- order_items: solo si el user es dueño del order
create policy "order_items_self" on order_items
  for all using (
    exists (
      select 1 from orders o
      where o.id = order_id and o.user_id = auth.uid()
    )
  );

-- products y variants: lectura pública
alter table products enable row level security;
alter table product_variants enable row level security;

create policy "products_public_read" on products
  for select using (activo = true);

create policy "variants_public_read" on product_variants
  for select using (true);
