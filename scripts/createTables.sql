drop table if exists users cascade;
create table users(
    id text not null,
    name text not null,
    email text not null,
    favorites text[],
    owned_items text[],
    primary key (id)
);

drop type if exists garment_types cascade;
create type garment_types as enum (
    'shirt',
    'pants',
    'dress',
    'skirt',
    'jacket',
    'shorts',
    'shoes',
    'accessories'
);

drop type if exists basic_colors cascade;
create type basic_colors as enum (
    'black',
    'white',
    'red',
    'orange',
    'yellow',
    'green',
    'blue',
    'purple',
    'pink',
    'brown'
);

drop type if exists garment_styles cascade;
create type garment_styles as enum (
    'casual',
    'formal',
    'sport',
    'goth',
    'cute',
    'ethereal',
    'cyberwear',
    'cottage core'
);

drop table if exists bundles cascade;
create table bundles (
    id text primary key,
    title text not null,
    description text,
    tags jsonb,
    item_ids_per_color text[],
    additional_images_src text[]
);

drop table if exists items cascade;
create table items (
    id text primary key,
    bundle_id text not null references bundles(id) on delete cascade,
    color basic_colors not null,
    src text not null,
    style_tags garment_styles,
    outfit_variations_ids text[]
);

drop table if exists outfit_variations cascade;
create table outfit_variations (
    id text primary key,
    item_id text references items(id),
    png_src text not null,
    x int not null,
    y int not null,
    scale float not null
);

drop table if exists outfits cascade;
create table outfits (
    id text primary key,
    creator_id text not null references users(id),
    date_of_creation date not null
);

drop table if exists outfit_layers cascade;
create table outfit_layers (
    outfit_id text not null references outfits(id),
    variation_id text not null references outfit_variations(id),
    primary key (outfit_id, variation_id)
);

drop table if exists order_items cascade;
create table order_items (
    item_id text not null references items(id),
    color basic_colors not null,
    size text not null,
    price numeric(10, 2) not null,
    primary key (item_id, color, size)
);

drop type if exists shipping_status cascade;
create type shipping_status as enum (
    'pending',
    'processing',
    'shipped',
    'out for delivery',
    'delivered',
    'cancelled',
    'complete',
    'returned'
);

drop table if exists orders cascade;
create table orders (
    id text primary key,
    coupon_code text,
    total_price numeric(10, 2) not null,
    date date not null,
    status shipping_status not null,
    tracking_code text,
    delivery_address text,
    is_gift boolean not null,
    user_id text not null references users(id)
);

