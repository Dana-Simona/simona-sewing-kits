delete from order_items;

delete from outfit_layers;

delete from orders;

delete from outfits;

delete from outfit_variations;

delete from sewing_kit_items;

delete from shop_item_bundles;

delete from tools;

delete from users;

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
        '{"kit1", "kit2", "kit3"}',
        '{"item1", "item2", "item3"}',
        '{"tool-101", "foot-201", "tool-103"}'
    ),
    (
        'user2',
        'jane smith',
        'jane@example.com',
        '{"kit1", "kit5", "kit2"}',
        '{"item4", "item5", "item6"}',
        '{"tool-104", "tool-105", "foot-202"}'
    ),
    (
        'user3',
        'alice johnson',
        'alice@example.com',
        '{"kit7", "kit8", "kit9"}',
        '{"item7", "item8", "item9"}',
        '{"tool-102", "foot-203", "tool-101"}'
    ),
    (
        'user4',
        'bob brown',
        'bob@example.com',
        '{"kit10", "kit11", "kit12"}',
        '{"item10", "item11", "item12"}',
        '{"tool-103", "tool-104", "foot-201"}'
    ),
    (
        'user5',
        'emma davis',
        'emma@example.com',
        '{"kit13", "kit14", "kit15"}',
        '{"item13", "item14", "item15"}',
        '{"tool-105", "foot-202", "tool-102"}'
    ),
    (
        'user6',
        'michael wilson',
        'michael@example.com',
        '{"kit16", "kit17", "kit18"}',
        '{"item16", "item17", "item18"}',
        '{"tool-101", "foot-203", "tool-104"}'
    ),
    (
        'user7',
        'sophia martinez',
        'sophia@example.com',
        '{"kit19", "kit20", "kit21"}',
        '{"item19", "item20", "item21"}',
        '{"tool-102", "tool-103", "foot-201"}'
    ),
    (
        'user8',
        'liam taylor',
        'liam@example.com',
        '{"kit22", "kit23", "kit24"}',
        '{"item22", "item23", "item24"}',
        '{"tool-104", "foot-202", "tool-105"}'
    ),
    (
        'user9',
        'olivia anderson',
        'olivia@example.com',
        '{"kit25", "kit26", "kit27"}',
        '{"item25", "item26", "item27"}',
        '{"tool-101", "tool-102", "foot-203"}'
    ),
    (
        'user10',
        'william thomas',
        'william@example.com',
        '{"kit28", "kit29", "kit30"}',
        '{"item28", "item29", "item30"}',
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
        tools_id_needed,
        fabric_type,
        fabric_length,
        tags,
        item_ids_per_color,
        additional_images_src
    )
VALUES
    (
        'bundle1',
        'summer dress bundle',
        '{tool-101, tool-102, tool-103}',
        'cotton',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "dress", "is_modest": true, "collection": "summer"}',
        '{"kit1", "kit2", "kit3", "kit4"}',
        '{"/placeholders/additionalPic1.jpg", "/placeholders/additionalPic2.jpg", "/placeholders/additionalPic3.jpg"}'
    ),
    (
        'bundle2',
        'winter coat bundle',
        '{tool-102, tool-104, tool-105, foot-201}',
        'wool',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6, "xxl": 7, "xxxl": 8}',
        '{"type": "jacket", "is_modest": false, "collection": "winter"}',
        '{"kit5", "kit6", "kit7"}',
        '{"/placeholders/additionalPic2.jpg", "/placeholders/additionalPic3.jpg", "/placeholders/additionalPic4.jpg"}'
    ),
    (
        'bundle3',
        'formal suit bundle',
        '{tool-103, tool-104, foot-202}',
        'polyester',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "pants", "is_modest": true, "collection": "formal"}',
        '{"kit8", "kit9", "kit10", "kit11"}',
        '{"/placeholders/additionalPic3.jpg", "/placeholders/additionalPic4.jpg", "/placeholders/additionalPic5.jpg"}'
    ),
    (
        'bundle4',
        'summer shirt bundle',
        '{tool-104, tool-103, tool-102, foot-203}',
        'cotton',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "shirt", "is_modest": true, "collection": "summer"}',
        '{"kit12", "kit13"}',
        '{"/placeholders/additionalPic1.jpg", "/placeholders/additionalPic3.jpg", "/placeholders/additionalPic5.jpg"}'
    ),
    (
        'bundle5',
        'casual skirt bundle',
        '{tool-104, tool-105, foot-201}',
        'linen',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "skirt", "is_modest": false, "collection": "casual"}',
        '{"kit14", "kit15", "kit1", "kit2", "kit3"}',
        '{"/placeholders/additionalPic2.jpg", "/placeholders/additionalPic4.jpg", "/placeholders/additionalPic1.jpg"}'
    ),
    (
        'bundle6',
        'sport shorts bundle',
        '{tool-101, tool-103, foot-202}',
        'nylon',
        '{"xs": 1, "s": 1.5, "m": 2, "l": 2.5, "xl": 3, "xxl": 3.5, "xxxl": 4}',
        '{"type": "shorts", "is_modest": false, "collection": "sport"}',
        '{"kit4", "kit5", "kit6"}',
        '{"/placeholders/additionalPic1.jpg", "/placeholders/additionalPic2.jpg", "/placeholders/additionalPic5.jpg"}'
    ),
    (
        'bundle7',
        'goth dress bundle',
        '{tool-102, foot-203, tool-105}',
        'silk',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6, "xxl": 7, "xxxl": 8}',
        '{"type": "dress", "is_modest": true, "collection": "goth"}',
        '{"kit7", "kit8", "kit9", "kit10"}',
        '{"/placeholders/additionalPic3.jpg", "/placeholders/additionalPic4.jpg", "/placeholders/additionalPic2.jpg"}'
    ),
    (
        'bundle8',
        'cottage core shirt bundle',
        '{tool-101, tool-104, foot-201}',
        'cotton',
        '{"xs": 1, "s": 1.5, "m": 2, "l": 2.5, "xl": 3, "xxl": 3.5, "xxxl": 4}',
        '{"type": "shirt", "is_modest": true, "collection": "cottage core"}',
        '{"kit11", "kit12", "kit13"}',
        '{"/placeholders/additionalPic4.jpg", "/placeholders/additionalPic5.jpg", "/placeholders/additionalPic1.jpg"}'
    ),
    (
        'bundle9',
        'ethereal pants bundle',
        '{tool-103, tool-105, foot-202}',
        'silk',
        '{"xs": 1.5, "s": 2, "m": 2.5, "l": 3, "xl": 3.5, "xxl": 4, "xxxl": 4.5}',
        '{"type": "pants", "is_modest": true, "collection": "ethereal"}',
        '{"kit14", "kit15", "kit1"}',
        '{"/placeholders/additionalPic2.jpg", "/placeholders/additionalPic3.jpg", "/placeholders/additionalPic5.jpg"}'
    ),
    (
        'bundle10',
        'cyberwear jacket bundle',
        '{tool-102, tool-104, foot-203}',
        'polyester',
        '{"xs": 2, "s": 2.5, "m": 3, "l": 3.5, "xl": 4, "xxl": 4.5, "xxxl": 5}',
        '{"type": "jacket", "is_modest": false, "collection": "cyberwear"}',
        '{"kit2", "kit3", "kit4", "kit5"}',
        '{"/placeholders/additionalPic1.jpg", "/placeholders/additionalPic4.jpg", "/placeholders/additionalPic3.jpg"}'
    ),
    (
        'bundle11',
        'formal dress bundle',
        '{tool-101, tool-105, foot-201}',
        'silk',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6, "xxl": 7, "xxxl": 8}',
        '{"type": "dress", "is_modest": true, "collection": "formal"}',
        '{"kit6", "kit7", "kit8", "kit9", "kit10"}',
        '{"/placeholders/additionalPic3.jpg", "/placeholders/additionalPic5.jpg", "/placeholders/additionalPic2.jpg"}'
    ),
    (
        'bundle12',
        'cute skirt bundle',
        '{tool-103, tool-104, foot-202}',
        'cotton',
        '{"xs": 1, "s": 1.5, "m": 2, "l": 2.5, "xl": 3, "xxl": 3.5, "xxxl": 4}',
        '{"type": "skirt", "is_modest": true, "collection": "cute"}',
        '{"kit11", "kit12"}',
        '{"/placeholders/additionalPic2.jpg", "/placeholders/additionalPic4.jpg", "/placeholders/additionalPic1.jpg"}'
    ),
    (
        'bundle13',
        'casual pants bundle',
        '{tool-101, tool-102, tool-105}',
        'linen',
        '{"xs": 1.5, "s": 2, "m": 2.5, "l": 3, "xl": 3.5, "xxl": 4, "xxxl": 4.5}',
        '{"type": "pants", "is_modest": false, "collection": "casual"}',
        '{"kit13", "kit14", "kit15", "kit1"}',
        '{"/placeholders/additionalPic1.jpg", "/placeholders/additionalPic3.jpg", "/placeholders/additionalPic5.jpg"}'
    ),
    (
        'bundle14',
        'sport shirt bundle',
        '{tool-104, foot-202, tool-103}',
        'nylon',
        '{"xs": 1, "s": 1.5, "m": 2, "l": 2.5, "xl": 3, "xxl": 3.5, "xxxl": 4}',
        '{"type": "shirt", "is_modest": false, "collection": "sport"}',
        '{"kit2", "kit3", "kit4"}',
        '{"/placeholders/additionalPic4.jpg", "/placeholders/additionalPic2.jpg", "/placeholders/additionalPic3.jpg"}'
    ),
    (
        'bundle15',
        'goth jacket bundle',
        '{tool-102, tool-105, foot-203}',
        'wool',
        '{"xs": 2, "s": 2.5, "m": 3, "l": 3.5, "xl": 4, "xxl": 4.5, "xxxl": 5}',
        '{"type": "jacket", "is_modest": true, "collection": "goth"}',
        '{"kit5", "kit6", "kit7", "kit8"}',
        '{"/placeholders/additionalPic5.jpg", "/placeholders/additionalPic1.jpg", "/placeholders/additionalPic2.jpg"}'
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
    -- Bundle 1 (4 kits)
    (
        'kit1',
        'bundle1',
        'white',
        NULL,
        '/placeholders/outfitPic2.jpg',
        '{"casual", "formal"}',
        '{"variation1", "variation2"}'
    ),
    (
        'kit2',
        'bundle1',
        'black',
        NULL,
        '/placeholders/outfitPic13.jpg',
        '{"formal"}',
        '{"variation3", "variation4"}'
    ),
    (
        'kit3',
        'bundle1',
        'blue',
        NULL,
        '/placeholders/outfitPic4.jpg',
        '{"casual"}',
        '{"variation5", "variation6"}'
    ),
    (
        'kit4',
        'bundle1',
        'red',
        '#ff0000',
        '/placeholders/outfitPic5.jpg',
        '{"casual"}',
        '{"variation7", "variation8"}'
    ),
    -- Bundle 2 (3 kits)
    (
        'kit5',
        'bundle2',
        'green',
        NULL,
        '/placeholders/outfitPic12.jpg',
        '{"casual"}',
        '{"variation9", "variation10"}'
    ),
    (
        'kit6',
        'bundle2',
        'yellow',
        NULL,
        '/placeholders/outfitPic15.jpg',
        '{"casual"}',
        '{"variation11", "variation12"}'
    ),
    (
        'kit7',
        'bundle2',
        'orange',
        NULL,
        '/placeholders/outfitPic10.jpg',
        '{"casual"}',
        '{"variation13", "variation14"}'
    ),
    -- Bundle 3 (4 kits)
    (
        'kit8',
        'bundle3',
        'pink',
        NULL,
        '/placeholders/outfitPic8.jpg',
        '{"formal"}',
        '{"variation15", "variation16"}'
    ),
    (
        'kit9',
        'bundle3',
        'purple',
        '#800080',
        '/placeholders/outfitPic1.jpg',
        '{"casual"}',
        '{"variation17", "variation18"}'
    ),
    (
        'kit10',
        'bundle3',
        'brown',
        NULL,
        '/placeholders/outfitPic3.jpg',
        '{"casual"}',
        '{"variation19", "variation20"}'
    ),
    (
        'kit11',
        'bundle3',
        'black',
        NULL,
        '/placeholders/outfitPic13.jpg',
        '{"formal"}',
        '{"variation21", "variation22"}'
    ),
    -- Bundle 4 (3 kits)
    (
        'kit12',
        'bundle4',
        'white',
        '#ffffff',
        '/placeholders/outfitPic2.jpg',
        '{"casual", "formal"}',
        '{"variation23", "variation24"}'
    ),
    (
        'kit13',
        'bundle4',
        'blue',
        NULL,
        '/placeholders/outfitPic4.jpg',
        '{"casual"}',
        '{"variation25", "variation26"}'
    ),
    (
        'kit14',
        'bundle4',
        'red',
        NULL,
        '/placeholders/outfitPic5.jpg',
        '{"casual"}',
        '{"variation27", "variation28"}'
    ),
    -- Bundle 5 (4 kits)
    (
        'kit15',
        'bundle5',
        'green',
        NULL,
        '/placeholders/outfitPic12.jpg',
        '{"casual"}',
        '{"variation29", "variation30"}'
    ),
    (
        'kit16',
        'bundle5',
        'yellow',
        NULL,
        '/placeholders/outfitPic15.jpg',
        '{"casual"}',
        '{"variation31", "variation32"}'
    ),
    (
        'kit17',
        'bundle5',
        'orange',
        NULL,
        '/placeholders/outfitPic10.jpg',
        '{"casual"}',
        '{"variation33", "variation34"}'
    ),
    (
        'kit18',
        'bundle5',
        'pink',
        NULL,
        '/placeholders/outfitPic8.jpg',
        '{"formal"}',
        '{"variation35", "variation36"}'
    ),
    -- Bundle 6 (3 kits)
    (
        'kit19',
        'bundle6',
        'purple',
        NULL,
        '/placeholders/outfitPic1.jpg',
        '{"casual"}',
        '{"variation37", "variation38"}'
    ),
    (
        'kit20',
        'bundle6',
        'brown',
        NULL,
        '/placeholders/outfitPic3.jpg',
        '{"casual"}',
        '{"variation39", "variation40"}'
    ),
    (
        'kit21',
        'bundle6',
        'black',
        NULL,
        '/placeholders/outfitPic13.jpg',
        '{"formal"}',
        '{"variation41", "variation42"}'
    ),
    -- Bundle 7 (4 kits)
    (
        'kit22',
        'bundle7',
        'white',
        NULL,
        '/placeholders/outfitPic7.jpg',
        '{"casual", "formal"}',
        '{"variation43", "variation44"}'
    ),
    (
        'kit23',
        'bundle7',
        'blue',
        NULL,
        '/placeholders/outfitPic11.jpg',
        '{"casual"}',
        '{"variation45", "variation46"}'
    ),
    (
        'kit24',
        'bundle7',
        'red',
        NULL,
        '/placeholders/outfitPic5.jpg',
        '{"casual"}',
        '{"variation47", "variation48"}'
    ),
    (
        'kit25',
        'bundle7',
        'green',
        NULL,
        '/placeholders/outfitPic12.jpg',
        '{"casual"}',
        '{"variation49", "variation50"}'
    ),
    -- Bundle 8 (3 kits)
    (
        'kit26',
        'bundle8',
        'yellow',
        NULL,
        '/placeholders/outfitPic15.jpg',
        '{"casual"}',
        '{"variation51", "variation52"}'
    ),
    (
        'kit27',
        'bundle8',
        'orange',
        NULL,
        '/placeholders/outfitPic10.jpg',
        '{"casual"}',
        '{"variation53", "variation54"}'
    ),
    (
        'kit28',
        'bundle8',
        'pink',
        NULL,
        '/placeholders/outfitPic8.jpg',
        '{"formal"}',
        '{"variation55", "variation56"}'
    ),
    -- Bundle 9 (4 kits)
    (
        'kit29',
        'bundle9',
        'purple',
        NULL,
        '/placeholders/outfitPic14.jpg',
        '{"casual"}',
        '{"variation57", "variation58"}'
    ),
    (
        'kit30',
        'bundle9',
        'brown',
        NULL,
        '/placeholders/outfitPic6.jpg',
        '{"casual"}',
        '{"variation59", "variation60"}'
    ),
    (
        'kit31',
        'bundle9',
        'black',
        NULL,
        '/placeholders/outfitPic13.jpg',
        '{"formal"}',
        '{"variation61", "variation62"}'
    ),
    (
        'kit32',
        'bundle9',
        'white',
        NULL,
        '/placeholders/outfitPic7.jpg',
        '{"casual", "formal"}',
        '{"variation63", "variation64"}'
    ),
    -- Bundle 10 (3 kits)
    (
        'kit33',
        'bundle10',
        'blue',
        NULL,
        '/placeholders/outfitPic11.jpg',
        '{"casual"}',
        '{"variation65", "variation66"}'
    ),
    (
        'kit34',
        'bundle10',
        'red',
        NULL,
        '/placeholders/outfitPic5.jpg',
        '{"casual"}',
        '{"variation67", "variation68"}'
    ),
    (
        'kit35',
        'bundle10',
        'green',
        NULL,
        '/placeholders/outfitPic12.jpg',
        '{"casual"}',
        '{"variation69", "variation70"}'
    ),
    -- Bundle 11 (4 kits)
    (
        'kit36',
        'bundle11',
        'yellow',
        NULL,
        '/placeholders/outfitPic15.jpg',
        '{"casual"}',
        '{"variation71", "variation72"}'
    ),
    (
        'kit37',
        'bundle11',
        'orange',
        NULL,
        '/placeholders/outfitPic10.jpg',
        '{"casual"}',
        '{"variation73", "variation74"}'
    ),
    (
        'kit38',
        'bundle11',
        'pink',
        NULL,
        '/placeholders/outfitPic8.jpg',
        '{"formal"}',
        '{"variation75", "variation76"}'
    ),
    (
        'kit39',
        'bundle11',
        'purple',
        NULL,
        '/placeholders/outfitPic10.jpg',
        '{"casual"}',
        '{"variation77", "variation78"}'
    ),
    -- Bundle 12 (3 kits)
    (
        'kit40',
        'bundle12',
        'brown',
        NULL,
        '/placeholders/outfitPic6.jpg',
        '{"casual"}',
        '{"variation79", "variation80"}'
    ),
    (
        'kit41',
        'bundle12',
        'black',
        NULL,
        '/placeholders/outfitPic13.jpg',
        '{"formal"}',
        '{"variation81", "variation82"}'
    ),
    (
        'kit42',
        'bundle12',
        'white',
        NULL,
        '/placeholders/outfitPic7.jpg',
        '{"casual", "formal"}',
        '{"variation83", "variation84"}'
    ),
    -- Bundle 13 (4 kits)
    (
        'kit43',
        'bundle13',
        'blue',
        NULL,
        '/placeholders/outfitPic11.jpg',
        '{"casual"}',
        '{"variation85", "variation86"}'
    ),
    (
        'kit44',
        'bundle13',
        'red',
        NULL,
        '/placeholders/outfitPic5.jpg',
        '{"casual"}',
        '{"variation87", "variation88"}'
    ),
    (
        'kit45',
        'bundle13',
        'green',
        NULL,
        '/placeholders/outfitPic12.jpg',
        '{"casual"}',
        '{"variation89", "variation90"}'
    ),
    (
        'kit46',
        'bundle13',
        'yellow',
        NULL,
        '/placeholders/outfitPic15.jpg',
        '{"casual"}',
        '{"variation91", "variation92"}'
    ),
    -- Bundle 14 (3 kits)
    (
        'kit47',
        'bundle14',
        'orange',
        NULL,
        '/placeholders/outfitPic10.jpg',
        '{"casual"}',
        '{"variation93", "variation94"}'
    ),
    (
        'kit48',
        'bundle14',
        'pink',
        NULL,
        '/placeholders/outfitPic8.jpg',
        '{"formal"}',
        '{"variation95", "variation96"}'
    ),
    (
        'kit49',
        'bundle14',
        'purple',
        NULL,
        '/placeholders/outfitPic14.jpg',
        '{"casual"}',
        '{"variation97", "variation98"}'
    ),
    -- Bundle 15 (3 kits)
    (
        'kit50',
        'bundle15',
        'brown',
        NULL,
        '/placeholders/outfitPic6.jpg',
        '{"casual"}',
        '{"variation99", "variation100"}'
    );

insert into
    outfit_variations (id, item_id, color, png_src, x, y)
values
    (
        'variation1',
        'kit1',
        'white',
        'variation1.png',
        10,
        20
    ),
    (
        'variation2',
        'kit1',
        'white',
        'variation2.png',
        15,
        25
    ),
    (
        'variation3',
        'kit2',
        'black',
        'variation3.png',
        30,
        40
    ),
    (
        'variation4',
        'kit2',
        'black',
        'variation4.png',
        35,
        45
    ),
    (
        'variation5',
        'kit3',
        'blue',
        'variation5.png',
        50,
        60
    ),
    (
        'variation6',
        'kit3',
        'blue',
        'variation6.png',
        55,
        65
    ),
    (
        'variation7',
        'kit4',
        'red',
        'variation7.png',
        70,
        80
    ),
    (
        'variation8',
        'kit4',
        'red',
        'variation8.png',
        75,
        85
    ),
    (
        'variation9',
        'kit5',
        'green',
        'variation9.png',
        90,
        100
    ),
    (
        'variation10',
        'kit5',
        'green',
        'variation10.png',
        95,
        105
    ),
    (
        'variation11',
        'kit6',
        'yellow',
        'variation11.png',
        110,
        120
    ),
    (
        'variation12',
        'kit6',
        'yellow',
        'variation12.png',
        115,
        125
    ),
    (
        'variation13',
        'kit7',
        'orange',
        'variation13.png',
        130,
        140
    ),
    (
        'variation14',
        'kit7',
        'orange',
        'variation14.png',
        135,
        145
    ),
    (
        'variation15',
        'kit8',
        'pink',
        'variation15.png',
        150,
        160
    ),
    (
        'variation16',
        'kit8',
        'pink',
        'variation16.png',
        155,
        165
    ),
    (
        'variation17',
        'kit9',
        'purple',
        'variation17.png',
        170,
        180
    ),
    (
        'variation18',
        'kit9',
        'purple',
        'variation18.png',
        175,
        185
    ),
    (
        'variation19',
        'kit10',
        'brown',
        'variation19.png',
        190,
        200
    ),
    (
        'variation20',
        'kit10',
        'brown',
        'variation20.png',
        195,
        205
    );

insert into
    outfits (id, creator_id, date_of_creation)
values
    ('outfit1', 'user1', '2024-05-01'),
    ('outfit2', 'user2', '2024-05-02'),
    ('outfit3', 'user3', '2024-05-03'),
    ('outfit4', 'user4', '2024-05-04'),
    ('outfit5', 'user5', '2024-05-05'),
    ('outfit6', 'user6', '2024-05-06'),
    ('outfit7', 'user7', '2024-05-07'),
    ('outfit8', 'user8', '2024-05-08'),
    ('outfit9', 'user9', '2024-05-09'),
    ('outfit10', 'user10', '2024-05-10');

insert into
    outfit_layers (outfit_id, variation_id)
values
    ('outfit1', 'variation1'),
    ('outfit1', 'variation3'),
    ('outfit2', 'variation5'),
    ('outfit2', 'variation7'),
    ('outfit3', 'variation9'),
    ('outfit3', 'variation11'),
    ('outfit4', 'variation13'),
    ('outfit4', 'variation15'),
    ('outfit5', 'variation17'),
    ('outfit5', 'variation19'),
    ('outfit6', 'variation2'),
    ('outfit6', 'variation4'),
    ('outfit7', 'variation6'),
    ('outfit7', 'variation8'),
    ('outfit8', 'variation10'),
    ('outfit8', 'variation12'),
    ('outfit9', 'variation14'),
    ('outfit9', 'variation16'),
    ('outfit10', 'variation18'),
    ('outfit10', 'variation20');

insert into
    order_items (sewing_kit_id, color, size, tools, price)
values
    (
        'kit1',
        'white',
        'm',
        '{"scissors", "needle", "thread"}',
        50.00
    ),
    (
        'kit2',
        'black',
        'l',
        '{"scissors", "thread", "fabric scissors"}',
        80.00
    ),
    (
        'kit3',
        'blue',
        's',
        '{"scissors", "needle", "thread"}',
        65.00
    ),
    (
        'kit4',
        'red',
        'xl',
        '{"scissors", "needle", "thread"}',
        70.00
    ),
    (
        'kit5',
        'green',
        'm',
        '{"scissors", "needle", "thread"}',
        60.00
    ),
    (
        'kit6',
        'yellow',
        'm',
        '{"scissors", "needle", "thread"}',
        55.00
    ),
    (
        'kit7',
        'orange',
        's',
        '{"scissors", "needle", "thread"}',
        45.00
    ),
    (
        'kit8',
        'pink',
        'xl',
        '{"scissors", "thread", "fabric scissors"}',
        85.00
    ),
    (
        'kit9',
        'purple',
        'l',
        '{"scissors", "needle", "thread"}',
        75.00
    ),
    (
        'kit10',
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
        'user5'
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
        'user6'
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
        'user7'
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
        'user8'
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
        'user9'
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
        'user10'
    );