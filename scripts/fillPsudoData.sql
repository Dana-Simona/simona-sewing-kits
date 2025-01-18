delete from order_items;

delete from outfit_layers;

delete from orders;

delete from outfits;

delete from outfit_variations;

delete from sewing_kit_items;

delete from shop_item_bundles;

delete from tools;

delete from users;

insert into
    users (
        id,
        name,
        email,
        favorites,
        owned_items,
        owned_tools
    )
values
    (
        'user1',
        'john doe',
        'john@example.com',
        '{"kit1", "kit2", "kit3"}',
        '{"item1", "item2", "item3"}',
        '{"tool1", "tool2", "tool3"}'
    ),
    (
        'user2',
        'jane smith',
        'jane@example.com',
        '{"kit1", "kit5", "kit2"}',
        '{"item4", "item5", "item6"}',
        '{"tool4", "tool5", "tool6"}'
    ),
    (
        'user3',
        'alice johnson',
        'alice@example.com',
        '{"favorite7", "favorite8", "favorite9"}',
        '{"item7", "item8", "item9"}',
        '{"tool7", "tool8", "tool9"}'
    ),
    (
        'user4',
        'bob brown',
        'bob@example.com',
        '{"favorite10", "favorite11", "favorite12"}',
        '{"item10", "item11", "item12"}',
        '{"tool10", "tool11", "tool12"}'
    ),
    (
        'user5',
        'emma davis',
        'emma@example.com',
        '{"favorite13", "favorite14", "favorite15"}',
        '{"item13", "item14", "item15"}',
        '{"tool13", "tool14", "tool15"}'
    ),
    (
        'user6',
        'michael wilson',
        'michael@example.com',
        '{"favorite16", "favorite17", "favorite18"}',
        '{"item16", "item17", "item18"}',
        '{"tool16", "tool17", "tool18"}'
    ),
    (
        'user7',
        'sophia martinez',
        'sophia@example.com',
        '{"favorite19", "favorite20", "favorite21"}',
        '{"item19", "item20", "item21"}',
        '{"tool19", "tool20", "tool21"}'
    ),
    (
        'user8',
        'liam taylor',
        'liam@example.com',
        '{"favorite22", "favorite23", "favorite24"}',
        '{"item22", "item23", "item24"}',
        '{"tool22", "tool23", "tool24"}'
    ),
    (
        'user9',
        'olivia anderson',
        'olivia@example.com',
        '{"favorite25", "favorite26", "favorite27"}',
        '{"item25", "item26", "item27"}',
        '{"tool25", "tool26", "tool27"}'
    ),
    (
        'user10',
        'william thomas',
        'william@example.com',
        '{"favorite28", "favorite29", "favorite30"}',
        '{"item28", "item29", "item30"}',
        '{"tool28", "tool29", "tool30"}'
    );

insert into
    tools (
        title,
        base_price,
        markup_price,
        src,
        is_negotiable,
        in_stock,
        order_link
    )
values
    (
        'scissors',
        10,
        5,
        'scissors.jpg',
        true,
        100,
        'scissors_order'
    ),
    (
        'needle',
        5,
        3,
        'needle.jpg',
        true,
        200,
        'needle_order'
    ),
    (
        'thread',
        3,
        2,
        'thread.jpg',
        true,
        150,
        'thread_order'
    ),
    (
        'measuring tape',
        8,
        4,
        'measuring_tape.jpg',
        true,
        80,
        'measuring_tape_order'
    ),
    (
        'sewing machine',
        200,
        100,
        'sewing_machine.jpg',
        false,
        50,
        'sewing_machine_order'
    ),
    (
        'iron',
        15,
        10,
        'iron.jpg',
        true,
        120,
        'iron_order'
    ),
    ('pins', 2, 1, 'pins.jpg', true, 300, 'pins_order'),
    (
        'fabric scissors',
        12,
        6,
        'fabric_scissors.jpg',
        true,
        90,
        'fabric_scissors_order'
    ),
    (
        'cutting mat',
        20,
        15,
        'cutting_mat.jpg',
        true,
        70,
        'cutting_mat_order'
    ),
    (
        'seam ripper',
        4,
        2,
        'seam_ripper.jpg',
        true,
        180,
        'seam_ripper_order'
    );

insert into
    shop_item_bundles (
        id,
        title,
        tools_needed,
        fabric_type,
        fabric_length,
        tags,
        item_ids_per_color,
        additional_images_src
    )
values
    (
        'bundle1',
        'summer dress bundle',
        '{"scissors", "needle", "thread"}',
        'cotton',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "dress", "is_modest": true, "collection": "summer"}',
        '{"kit1", "kit2", "kit3"}',
        '{"image1.jpg", "image2.jpg", "image3.jpg"}'
    ),
    (
        'bundle2',
        'winter coat bundle',
        '{"scissors", "thread", "fabric scissors"}',
        'wool',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6, "xxl": 7, "xxxl": 8}',
        '{"type": "jacket", "is_modest": false, "collection": "winter"}',
        '{"kit4", "kit5", "kit6"}',
        '{"image4.jpg", "image5.jpg", "image6.jpg"}'
    ),
    (
        'bundle3',
        'formal suit bundle',
        '{"scissors", "needle", "thread"}',
        'polyester',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "suit", "is_modest": true, "collection": "formal"}',
        '{"kit7", "kit8", "kit9"}',
        '{"image7.jpg", "image8.jpg", "image9.jpg"}'
    ),
    (
        'bundle4',
        'summer shirt bundle',
        '{"scissors", "needle", "thread"}',
        'cotton',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "shirt", "is_modest": true, "collection": "summer"}',
        '{"kit10", "kit2", "kit3"}',
        '{"image10.jpg", "image11.jpg", "image12.jpg"}'
    ),
    (
        'bundle5',
        'casual skirt bundle',
        '{"scissors", "needle", "thread"}',
        'linen',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "skirt", "is_modest": false, "collection": "casual"}',
        '{"kit3", "kit4", "kit5"}',
        '{"image13.jpg", "image14.jpg", "image15.jpg"}'
    );

insert into
    sewing_kit_items (
        id,
        bundle_id,
        color,
        custom_hex,
        src,
        style_tags,
        outfit_variations_ids
    )
values
    (
        'kit1',
        'bundle1',
        'white',
        '#ffffff',
        '/placeholders/outfitPic1.jpg',
        '{"casual", "formal"}',
        '{"variation1", "variation2"}'
    ),
    (
        'kit2',
        'bundle2',
        'black',
        '#000000',
        '/placeholders/outfitPic2.jpg',
        '{"formal", "casual"}',
        '{"variation3", "variation4"}'
    ),
    (
        'kit3',
        'bundle3',
        'blue',
        '#0000ff',
        '/placeholders/outfitPic3.jpg',
        '{"formal", "casual"}',
        '{"variation5", "variation6"}'
    ),
    (
        'kit4',
        'bundle4',
        'red',
        '#ff0000',
        '/placeholders/outfitPic4.jpg',
        '{"casual"}',
        '{"variation7", "variation8"}'
    ),
    (
        'kit5',
        'bundle5',
        'green',
        '#008000',
        '/placeholders/outfitPic5.jpg',
        '{"casual"}',
        '{"variation9", "variation10"}'
    ),
    (
        'kit6',
        'bundle1',
        'yellow',
        '#ffff00',
        '/placeholders/outfitPic1.jpg',
        '{"casual"}',
        '{"variation11", "variation12"}'
    ),
    (
        'kit7',
        'bundle2',
        'orange',
        '#ffa500',
        '/placeholders/outfitPic2.jpg',
        '{"casual"}',
        '{"variation13", "variation14"}'
    ),
    (
        'kit8',
        'bundle3',
        'pink',
        '#ffc0cb',
        '/placeholders/outfitPic3.jpg',
        '{"formal"}',
        '{"variation15", "variation16"}'
    ),
    (
        'kit9',
        'bundle4',
        'purple',
        '#800080',
        '/placeholders/outfitPic4.jpg',
        '{"casual"}',
        '{"variation17", "variation18"}'
    ),
    (
        'kit10',
        'bundle5',
        'brown',
        '#a52a2a',
        '/placeholders/outfitPic5.jpg',
        '{"casual"}',
        '{"variation19", "variation20"}'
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