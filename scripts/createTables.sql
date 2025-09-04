drop table if exists users cascade;
create table users(
    id text not null,
    name text not null,
    email text not null,
    favorites text[],
    owned_items text[],
    owned_tools text[],
    primary key (id)
);

drop table if exists tools cascade;
create table tools(
    id text,
    title text not null,
    base_price int not null,
    markup_price int not null,
    src text,
    is_negotiable boolean not null,
    in_stock int,
    order_link text,
    primary key (id)
);

drop type if exists fabric_types cascade;
create type fabric_types as enum (
    'cotton',
    'polyester',
    'wool',
    'silk',
    'linen',
    'nylon'
);

drop type if exists garment_types cascade;
create type garment_types as enum (
    'shirt',
    'pants',
    'dress',
    'skirt',
    'jacket',
    'shorts'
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

drop table if exists shop_item_bundles cascade;
create table shop_item_bundles (
    id text primary key,
    title text not null,
    description text,
    tools_id_needed text[],
    fabric_type fabric_types,
    fabric_length jsonb,
    tags jsonb,
    item_ids_per_color text[],
    additional_images_src text[]
);

drop table if exists sewing_kit_items cascade;
create table sewing_kit_items (
    id text primary key,
    bundle_id text not null references shop_item_bundles(id) on delete cascade,
    color basic_colors not null,
    custom_hex text,
    src text not null,
    style_tags garment_styles,
    outfit_variations_ids text[]
);

drop table if exists outfit_variations cascade;
create table outfit_variations (
    id text primary key,
    item_id text references sewing_kit_items(id),
    color basic_colors not null,
    png_src text not null,
    x int not null,
    y int not null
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
    sewing_kit_id text not null references sewing_kit_items(id),
    color basic_colors not null,
    size text not null,
    tools text[],
    price numeric(10, 2) not null,
    primary key (sewing_kit_id, color, size)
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

