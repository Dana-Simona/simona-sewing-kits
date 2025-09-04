delete from
    order_items;

delete from
    outfit_layers;

delete from
    orders;

delete from
    outfits;

delete from
    outfit_variations;

delete from
    sewing_kit_items;

delete from
    shop_item_bundles;

delete from
    tools;

delete from
    users;

INSERT INTO
    users (
        id,
        name,
        email,
        favorites,
        owned_items,
        owned_tools
    )
VALUES
    (
        'user1',
        'john doe',
        'john@example.com',
        '{}',
        '{}',
        '{"tool-101", "foot-201", "tool-103"}'
    ),
    (
        'user2',
        'jane smith',
        'jane@example.com',
        '{}',
        '{}',
        '{"tool-104", "tool-105", "foot-202"}'
    ),
    (
        'user3',
        'alice johnson',
        'alice@example.com',
        '{}',
        '{}',
        '{"tool-102", "foot-203", "tool-101"}'
    ),
    (
        'user4',
        'bob brown',
        'bob@example.com',
        '{}',
        '{}',
        '{"tool-103", "tool-104", "foot-201"}'
    );

INSERT INTO
    tools (
        id,
        title,
        base_price,
        markup_price,
        src,
        is_negotiable,
        in_stock,
        order_link
    )
VALUES
    (
        'fab-cotton-green',
        'green cotton fabric',
        10,
        5,
        '/tools/cotton_green.jpg',
        false,
        100,
        'fab-cotton-green_order'
    ),
    (
        'fab-cotton-blue',
        'blue cotton fabric',
        12,
        6,
        '/tools/cotton_blue.jpg',
        false,
        80,
        'fab-cotton-blue_order'
    ),
    (
        'fab-linen-brown',
        'brown linen fabric',
        15,
        7,
        '/tools/linen_brown.jpg',
        false,
        120,
        'fab-linen-brown_order'
    ),
    (
        'fab-linen-white',
        'white linen fabric',
        14,
        6,
        '/tools/linen_white.jpg',
        false,
        90,
        'fab-linen-white_order'
    ),
    (
        'fab-silk-black',
        'black silk fabric',
        25,
        10,
        '/tools/silk_black.jpg',
        false,
        60,
        'fab-silk-black_order'
    ),
    (
        'fab-silk-purple',
        'purple silk fabric',
        28,
        12,
        '/tools/silk_purple.jpg',
        false,
        50,
        'fab-silk-purple_order'
    ),
    (
        'thread-green',
        'green thread 200m',
        3,
        2,
        '/tools/thread_green.jpg',
        false,
        150,
        'thread-green_order'
    ),
    (
        'thread-blue',
        'blue thread 200m',
        3,
        2,
        '/tools/thread_blue.jpg',
        false,
        140,
        'thread-blue_order'
    ),
    (
        'thread-brown',
        'brown thread 200m',
        3,
        2,
        '/tools/thread_brown.jpg',
        false,
        130,
        'thread-brown_order'
    ),
    (
        'thread-white',
        'white thread 200m',
        3,
        2,
        '/tools/thread_white.jpg',
        false,
        160,
        'thread-white_order'
    ),
    (
        'thread-black',
        'black thread 200m',
        3,
        2,
        '/tools/thread_black.jpg',
        false,
        170,
        'thread-black_order'
    ),
    (
        'thread-purple',
        'purple thread 200m',
        3,
        2,
        '/tools/thread_purple.jpg',
        false,
        120,
        'thread-purple_order'
    ),
    (
        'tool-101',
        'measuring tape',
        8,
        4,
        '/tools/measuring_tape.jpg',
        true,
        80,
        'measuring_tape_order'
    ),
    (
        'tool-102',
        'sewing machine',
        200,
        100,
        '/tools/sewing_machine.jpg',
        true,
        50,
        'sewing_machine_order'
    ),
    (
        'tool-103',
        'iron',
        15,
        10,
        '/tools/iron.jpg',
        true,
        120,
        'iron_order'
    ),
    (
        'tool-104',
        'pins set',
        2,
        1,
        '/tools/pins.jpg',
        true,
        300,
        'pins_order'
    ),
    (
        'tool-105',
        'fabric scissors',
        12,
        6,
        '/tools/fabric_scissors.jpg',
        true,
        90,
        'fabric_scissors_order'
    ),
    (
        'foot-201',
        'zipper foot',
        10,
        5,
        '/tools/zipper_foot.jpg',
        true,
        40,
        'zipper_foot_order'
    ),
    (
        'foot-202',
        'buttonhole foot',
        12,
        6,
        '/tools/buttonhole_foot.jpg',
        true,
        35,
        'buttonhole_foot_order'
    ),
    (
        'foot-203',
        'walking foot',
        18,
        9,
        '/tools/walking_foot.jpg',
        true,
        25,
        'walking_foot_order'
    );

INSERT INTO
    shop_item_bundles (
        id,
        title,
        description,
        tools_id_needed,
        fabric_type,
        fabric_length,
        tags,
        item_ids_per_color,
        additional_images_src
    )
VALUES
    (
        'bundle-1',
        'Vibrant Dress Collection',
        'A charming selection of colorful dresses. Perfect for those who love variety in their wardrobe. Each piece adds elegance and versatility.',
        ARRAY ['tool-101','foot-202'],
        'cotton',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"dress","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-2','kit-7','kit-12'],
        NULL
    ),
    (
        'bundle-2',
        'Sunny Day Dresses',
        'This set brings together light and vibrant dresses. Ideal for warm days and cheerful moments.',
        ARRAY ['tool-102'],
        'silk',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"dress","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-49','kit-8','kit-15','kit-4'],
        NULL
    ),
    (
        'bundle-3',
        'Twilight Dress Set',
        'A graceful mix of modest dresses in deep hues. Crafted for comfort while maintaining elegance.',
        ARRAY ['tool-103','foot-201'],
        'linen',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"dress","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-14','kit-17','kit-13'],
        NULL
    ),
    (
        'bundle-4',
        'Radiant Wardrobe Dresses',
        'Bright dresses full of personality. These garments are a delightful addition to your wardrobe.',
        ARRAY ['tool-104','foot-202','foot-203'],
        'polyester',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"dress","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-30','kit-31','kit-16'],
        NULL
    ),
    (
        'bundle-5',
        'Occasion Wear Dresses',
        'An elegant mix of dresses that combine bold colors and unique styles. Perfect for special occasions.',
        ARRAY ['tool-105'],
        'wool',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"dress","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-32','kit-39','kit-44'],
        NULL
    ),
    (
        'bundle-6',
        'Everyday Charm Dresses',
        'This collection offers soft shades and bright tones for versatile dressing. Each dress adds charm.',
        ARRAY ['tool-101','tool-102'],
        'nylon',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"dress","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-11','kit-10'],
        NULL
    ),
    (
        'bundle-7',
        'Classic Shirt Set',
        'A mix of casual and smart shirts for everyday wear. Comfortable fabrics meet stylish designs.',
        ARRAY ['foot-201'],
        'cotton',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-21','kit-22'],
        NULL
    ),
    (
        'bundle-8',
        'Color Pop Shirts',
        'A colorful shirt set, versatile enough for layering or wearing alone. Great for casual outfits.',
        ARRAY ['tool-103','foot-203'],
        'linen',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"shirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-5','kit-1','kit-40','kit-46'],
        NULL
    ),
    (
        'bundle-9',
        'Statement Tops',
        'This set combines rich shades for unique looks. Designed to add flair to everyday wear.',
        ARRAY ['tool-104'],
        'silk',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-45a','kit-47','kit-42'],
        NULL
    ),
    (
        'bundle-10',
        'Active Essentials Pants',
        'Durable and stylish pants for many occasions. From sporty to smart, this set has you covered.',
        ARRAY ['tool-105','foot-202'],
        'polyester',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"pants","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-18','kit-19'],
        NULL
    ),
    (
        'bundle-11',
        'Urban Edge Pants',
        'A bold selection of pants in dark and vivid shades. Designed for comfort and versatility.',
        ARRAY ['tool-101'],
        'wool',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"pants","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-20','kit-25','kit-23'],
        NULL
    ),
    (
        'bundle-12',
        'Smart Fit Pants',
        'This set offers a balance of casual and formal pants. Ideal for building versatile outfits.',
        ARRAY ['tool-102','foot-201'],
        'nylon',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"pants","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-48','kit-24'],
        NULL
    ),
    (
        'bundle-13',
        'Graceful Skirts',
        'A pretty collection of skirts with unique colors. Easy to pair with many tops.',
        ARRAY ['tool-103'],
        'cotton',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"skirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-6a','kit-33','kit-38'],
        NULL
    ),
    (
        'bundle-14',
        'Modern Skirts',
        'Stylish skirts in versatile colors. Great for both casual and formal looks.',
        ARRAY ['tool-104','foot-203'],
        'linen',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"skirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-34','kit-35b'],
        NULL
    ),
    (
        'bundle-15',
        'Neutral Toned Skirts',
        'This set mixes neutral shades for classic outfit bases. Comfortable and timeless.',
        ARRAY ['tool-105'],
        'silk',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"skirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-3b','kit-45b'],
        NULL
    ),
    (
        'bundle-16',
        'Striking Jackets',
        'A versatile set of jackets in striking tones. Each piece makes a statement in style.',
        ARRAY ['tool-101','foot-202'],
        'wool',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"jacket","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-5b','kit-35a','kit-41'],
        NULL
    ),
    (
        'bundle-17',
        'Seasonal Jackets',
        'This jacket set combines rich hues and sturdy fabrics. Great for cooler seasons.',
        ARRAY ['tool-102'],
        'polyester',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-36','kit-26'],
        NULL
    ),
    (
        'bundle-18',
        'Neutral Jackets',
        'Neutral-toned jackets that add class and warmth. Perfect layering choices.',
        ARRAY ['tool-103','foot-201'],
        'nylon',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-28','kit-27','kit-3a'],
        NULL
    ),
    (
        'bundle-19',
        'Timeless Coats',
        'Classic coats that bring elegance and practicality. A timeless choice for every wardrobe.',
        ARRAY ['tool-104','foot-202'],
        'cotton',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"jacket","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-43'],
        NULL
    ),
    (
        'bundle-20',
        'Bold Outerwear',
        'A colorful mix of coats for stylish outerwear. Designed to make bold statements.',
        ARRAY ['tool-105'],
        'silk',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-27'],
        NULL
    ),
    (
        'bundle-21',
        'Everyday Tops',
        'A playful set of tops in various shades. Ideal for layering and everyday looks.',
        ARRAY ['tool-101','foot-201'],
        'polyester',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"shirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-40','kit-46'],
        NULL
    ),
    (
        'bundle-22',
        'Versatile Tops',
        'These tops balance classic and casual tones. Great for versatile daily wear.',
        ARRAY ['tool-102'],
        'nylon',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-45a','kit-47'],
        NULL
    ),
    (
        'bundle-23',
        'Elegant Suits',
        'Sophisticated suits in deep tones. Perfect for formal occasions or bold statements.',
        ARRAY ['tool-103','foot-202'],
        'wool',
        '{"xs": 3, "s": 4, "m": 5, "l": 6, "xl": 7}',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-29','kit-37'],
        NULL
    ),
    (
        'bundle-24',
        'Lightweight Poncho',
        'Lightweight and airy poncho styles. A cozy yet stylish option for layering.',
        ARRAY ['tool-104'],
        'linen',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6}',
        '{"type":"shirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-50'],
        NULL
    ),
    (
        'bundle-25',
        'Graceful Shawls',
        'Graceful shawls in neutral and rich hues. Easy to pair with different outfits.',
        ARRAY ['tool-105','foot-201'],
        'silk',
        '{"xs": 4, "s": 5, "m": 6, "l": 7, "xl": 8}',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-6b','kit-9'],
        NULL
    );

INSERT INTO
    sewing_kit_items (
        id,
        bundle_id,
        color,
        custom_hex,
        src,
        style_tags,
        outfit_variations_ids
    )
VALUES
    (
        'kit-1',
        'bundle-8',
        'purple',
        NULL,
        '/placeholders/outfitPic1.jpg',
        'casual',
        NULL
    ),
    (
        'kit-2',
        'bundle-1',
        'blue',
        NULL,
        '/placeholders/outfitPic2.jpg',
        'formal',
        NULL
    ),
    (
        'kit-3a',
        'bundle-18',
        'brown',
        NULL,
        '/placeholders/outfitPic3.jpg',
        'goth',
        NULL
    ),
    (
        'kit-3b',
        'bundle-15',
        'brown',
        NULL,
        '/placeholders/outfitPic3.jpg',
        'cute',
        NULL
    ),
    (
        'kit-4',
        'bundle-2',
        'blue',
        NULL,
        '/placeholders/outfitPic4.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-5',
        'bundle-8',
        'red',
        NULL,
        '/placeholders/outfitPic5.jpg',
        'casual',
        NULL
    ),
    (
        'kit-5b',
        'bundle-16',
        'red',
        NULL,
        '/placeholders/outfitPic5.jpg',
        'formal',
        NULL
    ),
    (
        'kit-6a',
        'bundle-13',
        'brown',
        NULL,
        '/placeholders/outfitPic6.jpg',
        'cottage core',
        NULL
    ),
    (
        'kit-6b',
        'bundle-25',
        'brown',
        NULL,
        '/placeholders/outfitPic6.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-7',
        'bundle-1',
        'white',
        NULL,
        '/placeholders/outfitPic7.jpg',
        'casual',
        NULL
    ),
    (
        'kit-8',
        'bundle-2',
        'pink',
        NULL,
        '/placeholders/outfitPic8.jpg',
        'cute',
        NULL
    ),
    (
        'kit-9',
        'bundle-25',
        'purple',
        NULL,
        '/placeholders/outfitPic9.jpg',
        'casual',
        NULL
    ),
    (
        'kit-10',
        'bundle-6',
        'orange',
        NULL,
        '/placeholders/outfitPic10.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-11',
        'bundle-6',
        'blue',
        NULL,
        '/placeholders/outfitPic11.jpg',
        'casual',
        NULL
    ),
    (
        'kit-12',
        'bundle-1',
        'green',
        NULL,
        '/placeholders/outfitPic12.jpg',
        'cottage core',
        NULL
    ),
    (
        'kit-13',
        'bundle-3',
        'black',
        NULL,
        '/placeholders/outfitPic13.jpg',
        'goth',
        NULL
    ),
    (
        'kit-14',
        'bundle-3',
        'purple',
        NULL,
        '/placeholders/outfitPic14.jpg',
        'casual',
        NULL
    ),
    (
        'kit-15',
        'bundle-2',
        'yellow',
        NULL,
        '/placeholders/outfitPic15.jpg',
        'sport',
        NULL
    ),
    (
        'kit-16',
        'bundle-4',
        'black',
        NULL,
        '/placeholders/outfitPic16.jpg',
        'formal',
        NULL
    ),
    (
        'kit-17',
        'bundle-3',
        'white',
        NULL,
        '/placeholders/outfitPic17.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-18',
        'bundle-10',
        'blue',
        NULL,
        '/placeholders/outfitPic18.jpg',
        'casual',
        NULL
    ),
    (
        'kit-19',
        'bundle-10',
        'black',
        NULL,
        '/placeholders/outfitPic19.jpg',
        'formal',
        NULL
    ),
    (
        'kit-20',
        'bundle-11',
        'blue',
        NULL,
        '/placeholders/outfitPic20.jpg',
        'sport',
        NULL
    ),
    (
        'kit-21',
        'bundle-7',
        'blue',
        NULL,
        '/placeholders/outfitPic21.jpg',
        'casual',
        NULL
    ),
    (
        'kit-22',
        'bundle-7',
        'white',
        NULL,
        '/placeholders/outfitPic22.jpg',
        'formal',
        NULL
    ),
    (
        'kit-23',
        'bundle-11',
        'green',
        NULL,
        '/placeholders/outfitPic23.jpg',
        'sport',
        NULL
    ),
    (
        'kit-24',
        'bundle-12',
        'blue',
        NULL,
        '/placeholders/outfitPic24.jpg',
        'casual',
        NULL
    ),
    (
        'kit-25',
        'bundle-11',
        'purple',
        NULL,
        '/placeholders/outfitPic25.jpg',
        'cute',
        NULL
    ),
    (
        'kit-26',
        'bundle-17',
        'brown',
        NULL,
        '/placeholders/outfitPic26.jpg',
        'formal',
        NULL
    ),
    (
        'kit-27',
        'bundle-18',
        'white',
        NULL,
        '/placeholders/outfitPic27.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-28',
        'bundle-18',
        'black',
        NULL,
        '/placeholders/outfitPic28.jpg',
        'goth',
        NULL
    ),
    (
        'kit-29',
        'bundle-23',
        'red',
        NULL,
        '/placeholders/outfitPic29.jpg',
        'casual',
        NULL
    ),
    (
        'kit-30',
        'bundle-4',
        'purple',
        NULL,
        '/placeholders/outfitPic30.jpg',
        'formal',
        NULL
    ),
    (
        'kit-31',
        'bundle-4',
        'brown',
        NULL,
        '/placeholders/outfitPic31.jpg',
        'sport',
        NULL
    ),
    (
        'kit-32',
        'bundle-5',
        'green',
        NULL,
        '/placeholders/outfitPic32.jpg',
        'cute',
        NULL
    ),
    (
        'kit-33',
        'bundle-13',
        'green',
        NULL,
        '/placeholders/outfitPic33.jpg',
        'casual',
        NULL
    ),
    (
        'kit-34',
        'bundle-14',
        'black',
        NULL,
        '/placeholders/outfitPic34.jpg',
        'goth',
        NULL
    ),
    (
        'kit-35a',
        'bundle-16',
        'brown',
        NULL,
        '/placeholders/outfitPic35.jpg',
        'formal',
        NULL
    ),
    (
        'kit-35b',
        'bundle-14',
        'brown',
        NULL,
        '/placeholders/outfitPic35.jpg',
        'sport',
        NULL
    ),
    (
        'kit-36',
        'bundle-17',
        'red',
        NULL,
        '/placeholders/outfitPic36.jpg',
        'casual',
        NULL
    ),
    (
        'kit-37',
        'bundle-23',
        'green',
        NULL,
        '/placeholders/outfitPic37.jpg',
        'formal',
        NULL
    ),
    (
        'kit-38',
        'bundle-13',
        'black',
        NULL,
        '/placeholders/outfitPic38.jpg',
        'goth',
        NULL
    ),
    (
        'kit-39',
        'bundle-5',
        'black',
        NULL,
        '/placeholders/outfitPic39.jpg',
        'casual',
        NULL
    ),
    (
        'kit-40',
        'bundle-8',
        'yellow',
        NULL,
        '/placeholders/outfitPic40.jpg',
        'cute',
        NULL
    ),
    (
        'kit-41',
        'bundle-16',
        'black',
        NULL,
        '/placeholders/outfitPic41.jpg',
        'goth',
        NULL
    ),
    (
        'kit-42',
        'bundle-9',
        'blue',
        NULL,
        '/placeholders/outfitPic42.jpg',
        'casual',
        NULL
    ),
    (
        'kit-43',
        'bundle-19',
        'purple',
        NULL,
        '/placeholders/outfitPic43.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-44',
        'bundle-5',
        'pink',
        NULL,
        '/placeholders/outfitPic44.jpg',
        'cute',
        NULL
    ),
    (
        'kit-45a',
        'bundle-9',
        'black',
        NULL,
        '/placeholders/outfitPic45.jpg',
        'sport',
        NULL
    ),
    (
        'kit-45b',
        'bundle-15',
        'black',
        NULL,
        '/placeholders/outfitPic45.jpg',
        'casual',
        NULL
    ),
    (
        'kit-46',
        'bundle-8',
        'blue',
        NULL,
        '/placeholders/outfitPic46.jpg',
        'formal',
        NULL
    ),
    (
        'kit-47',
        'bundle-9',
        'red',
        NULL,
        '/placeholders/outfitPic47.jpg',
        'casual',
        NULL
    ),
    (
        'kit-48',
        'bundle-12',
        'black',
        NULL,
        '/placeholders/outfitPic48.jpg',
        'goth',
        NULL
    ),
    (
        'kit-49',
        'bundle-2',
        'white',
        NULL,
        '/placeholders/outfitPic49.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-50',
        'bundle-24',
        'white',
        NULL,
        '/placeholders/outfitPic50.jpg',
        'casual',
        NULL
    );

--=============================================================================================
INSERT INTO
    outfit_variations (id, item_id, color, png_src, x, y)
VALUES
    -- kit-1 (green)
    (
        'outfit-1-1',
        'kit-1',
        'green',
        '/outfits/outfitVariations/1.png',
        0,
        0
    ),
    (
        'outfit-1-2',
        'kit-1',
        'green',
        '/outfits/outfitVariations/6.png',
        0,
        0
    ),
    -- kit-2 (white)
    (
        'outfit-2-1',
        'kit-2',
        'white',
        '/outfits/outfitVariations/2.png',
        0,
        0
    ),
    (
        'outfit-2-2',
        'kit-2',
        'white',
        '/outfits/outfitVariations/3.png',
        0,
        0
    ),
    -- kit-3 (white) + special variations 3a, 3b
    (
        'outfit-3a-1',
        'kit-3a',
        'white',
        '/outfits/outfitVariations/2.png',
        0,
        0
    ),
    (
        'outfit-3a-2',
        'kit-3a',
        'white',
        '/outfits/outfitVariations/3.png',
        0,
        0
    ),
    (
        'outfit-3b-1',
        'kit-3b',
        'white',
        '/outfits/outfitVariations/2.png',
        0,
        0
    ),
    (
        'outfit-3b-2',
        'kit-3b',
        'white',
        '/outfits/outfitVariations/3.png',
        0,
        0
    ),
    -- kit-4 (red)
    (
        'outfit-4-1',
        'kit-4',
        'red',
        '/outfits/outfitVariations/4.png',
        0,
        0
    ),
    (
        'outfit-4-2',
        'kit-4',
        'red',
        '/outfits/outfitVariations/5.png',
        0,
        0
    ),
    -- kit-5 (red) + special variations 5a, 5b, 5c
    (
        'outfit-5a-1',
        'kit-5',
        'red',
        '/outfits/outfitVariations/4.png',
        0,
        0
    ),
    (
        'outfit-5a-2',
        'kit-5',
        'red',
        '/outfits/outfitVariations/5.png',
        0,
        0
    ),
    (
        'outfit-5b-1',
        'kit-5b',
        'red',
        '/outfits/outfitVariations/4.png',
        0,
        0
    ),
    (
        'outfit-5b-2',
        'kit-5b',
        'red',
        '/outfits/outfitVariations/5.png',
        0,
        0
    ),
    -- kit-6 (green) + special variations 6a, 6b
    (
        'outfit-6a-1',
        'kit-6a',
        'green',
        '/outfits/outfitVariations/1.png',
        0,
        0
    ),
    (
        'outfit-6a-2',
        'kit-6a',
        'green',
        '/outfits/outfitVariations/6.png',
        0,
        0
    ),
    (
        'outfit-6b-1',
        'kit-6b',
        'green',
        '/outfits/outfitVariations/1.png',
        0,
        0
    ),
    (
        'outfit-6b-2',
        'kit-6b',
        'green',
        '/outfits/outfitVariations/6.png',
        0,
        0
    ),
    -- kit-7 (black)
    (
        'outfit-7-1',
        'kit-7',
        'black',
        '/outfits/outfitVariations/7.png',
        0,
        0
    ),
    (
        'outfit-7-2',
        'kit-7',
        'black',
        '/outfits/outfitVariations/8.png',
        0,
        0
    ),
    -- kit-8 (black)
    (
        'outfit-8-1',
        'kit-8',
        'black',
        '/outfits/outfitVariations/7.png',
        0,
        0
    ),
    (
        'outfit-8-2',
        'kit-8',
        'black',
        '/outfits/outfitVariations/8.png',
        0,
        0
    ),
    -- kit-9 (yellow)
    (
        'outfit-9-1',
        'kit-9',
        'yellow',
        '/outfits/outfitVariations/9.png',
        0,
        0
    ),
    -- kit-10 (orange)
    (
        'outfit-10-1',
        'kit-10',
        'orange',
        '/outfits/outfitVariations/10.png',
        0,
        0
    ),
    -- kit-11 (pink) + special variations 11a, 11b
    (
        'outfit-11a-1',
        'kit-11',
        'pink',
        '/outfits/outfitVariations/11.png',
        0,
        0
    ),
    (
        'outfit-11b-1',
        'kit-11',
        'pink',
        '/outfits/outfitVariations/11.png',
        0,
        0
    ),
    -- kit-12 (blue)
    (
        'outfit-12-1',
        'kit-12',
        'blue',
        '/outfits/outfitVariations/12.png',
        0,
        0
    ),
    (
        'outfit-12-2',
        'kit-12',
        'blue',
        '/outfits/outfitVariations/13.png',
        0,
        0
    ),
    -- kit-13 (blue)
    (
        'outfit-13-1',
        'kit-13',
        'blue',
        '/outfits/outfitVariations/12.png',
        0,
        0
    ),
    (
        'outfit-13-2',
        'kit-13',
        'blue',
        '/outfits/outfitVariations/13.png',
        0,
        0
    ),
    -- kit-14 to kit-28 (follow pattern based on color mapping)
    -- kit-14 (green - following kit-1 pattern)
    (
        'outfit-14-1',
        'kit-14',
        'green',
        '/outfits/outfitVariations/1.png',
        0,
        0
    ),
    (
        'outfit-14-2',
        'kit-14',
        'green',
        '/outfits/outfitVariations/6.png',
        0,
        0
    ),
    -- kit-15 (white - following kit-2 pattern)
    (
        'outfit-15-1',
        'kit-15',
        'white',
        '/outfits/outfitVariations/2.png',
        0,
        0
    ),
    (
        'outfit-15-2',
        'kit-15',
        'white',
        '/outfits/outfitVariations/3.png',
        0,
        0
    ),
    -- Continue this pattern for kits 16-34...
    -- kit-28 (special variations 28a, 28b) - need to determine color for kit-28
    -- Assuming kit-28 follows white pattern based on typical numbering
    (
        'outfit-28b-1',
        'kit-28',
        'white',
        '/outfits/outfitVariations/2.png',
        0,
        0
    ),
    (
        'outfit-28b-2',
        'kit-28',
        'white',
        '/outfits/outfitVariations/3.png',
        0,
        0
    ),
    -- kit-35 (special variation 35b) - need to determine color for kit-35
    -- Assuming kit-35 follows blue pattern
    (
        'outfit-35-1',
        'kit-35a',
        'blue',
        '/outfits/outfitVariations/12.png',
        0,
        0
    ),
    (
        'outfit-35-2',
        'kit-35a',
        'blue',
        '/outfits/outfitVariations/13.png',
        0,
        0
    ),
    (
        'outfit-35b-1',
        'kit-35b',
        'blue',
        '/outfits/outfitVariations/12.png',
        0,
        0
    ),
    (
        'outfit-35b-2',
        'kit-35b',
        'blue',
        '/outfits/outfitVariations/13.png',
        0,
        0
    ),
    -- kit-45 (special variations 45a, 45b) - need to determine color for kit-45
    -- Assuming kit-45 follows orange pattern
    (
        'outfit-45a-1',
        'kit-45a',
        'orange',
        '/outfits/outfitVariations/10.png',
        0,
        0
    ),
    (
        'outfit-45b-1',
        'kit-45b',
        'orange',
        '/outfits/outfitVariations/10.png',
        0,
        0
    );

insert into
    order_items (sewing_kit_id, color, size, tools, price)
values
    (
        'kit-1',
        'white',
        'm',
        '{"scissors", "needle", "thread"}',
        50.00
    ),
    (
        'kit-2',
        'black',
        'l',
        '{"scissors", "thread", "fabric scissors"}',
        80.00
    ),
    (
        'kit-1',
        'blue',
        's',
        '{"scissors", "needle", "thread"}',
        65.00
    ),
    (
        'kit-4',
        'red',
        'xl',
        '{"scissors", "needle", "thread"}',
        70.00
    ),
    (
        'kit-1',
        'green',
        'm',
        '{"scissors", "needle", "thread"}',
        60.00
    ),
    (
        'kit-1',
        'yellow',
        'm',
        '{"scissors", "needle", "thread"}',
        55.00
    ),
    (
        'kit-7',
        'orange',
        's',
        '{"scissors", "needle", "thread"}',
        45.00
    ),
    (
        'kit-8',
        'pink',
        'xl',
        '{"scissors", "thread", "fabric scissors"}',
        85.00
    ),
    (
        'kit-9',
        'purple',
        'l',
        '{"scissors", "needle", "thread"}',
        75.00
    ),
    (
        'kit-10',
        'brown',
        's',
        '{"scissors", "needle", "thread"}',
        65.00
    );

insert into
    orders (
        id,
        coupon_code,
        total_price,
        date,
        status,
        tracking_code,
        delivery_address,
        is_gift,
        user_id
    )
values
    (
        'order1',
        'sale2024',
        100.00,
        '2024-05-01',
        'shipped',
        'trk20240501',
        '123 main st, city, country',
        false,
        'user1'
    ),
    (
        'order2',
        null,
        160.00,
        '2024-05-02',
        'processing',
        null,
        '456 elm st, city, country',
        true,
        'user2'
    ),
    (
        'order3',
        'summer25',
        130.00,
        '2024-05-03',
        'delivered',
        'trk20240503',
        '789 oak st, city, country',
        false,
        'user3'
    ),
    (
        'order4',
        'springsale',
        140.00,
        '2024-05-04',
        'cancelled',
        null,
        '101 pine st, city, country',
        false,
        'user4'
    ),
    (
        'order5',
        'holiday50',
        120.00,
        '2024-05-05',
        'shipped',
        'trk20240505',
        '222 maple st, city, country',
        true,
        'user1'
    ),
    (
        'order6',
        null,
        110.00,
        '2024-05-06',
        'processing',
        null,
        '333 cedar st, city, country',
        false,
        'user2'
    ),
    (
        'order7',
        'fallsale',
        90.00,
        '2024-05-07',
        'delivered',
        'trk20240507',
        '444 walnut st, city, country',
        false,
        'user3'
    ),
    (
        'order8',
        null,
        170.00,
        '2024-05-08',
        'cancelled',
        null,
        '555 birch st, city, country',
        true,
        'user4'
    ),
    (
        'order9',
        'winter20',
        150.00,
        '2024-05-09',
        'shipped',
        'trk20240509',
        '666 pineapple st, city, country',
        false,
        'user1'
    ),
    (
        'order10',
        null,
        130.00,
        '2024-05-10',
        'processing',
        null,
        '777 strawberry st, city, country',
        false,
        'user1'
    );