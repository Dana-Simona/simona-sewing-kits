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
    items;

delete from
    bundles;

delete from
    users;

INSERT INTO
    users (
        id,
        name,
        email,
        favorites,
        owned_items
    )
VALUES
    (
        'user1',
        'john doe',
        'john@example.com',
        '{}',
        '{}'
    ),
    (
        'user2',
        'jane smith',
        'jane@example.com',
        '{}',
        '{}'
    ),
    (
        'user3',
        'alice johnson',
        'alice@example.com',
        '{}',
        '{}'
    ),
    (
        'user4',
        'bob brown',
        'bob@example.com',
        '{}',
        '{}'
    );

INSERT INTO
    bundles (
        id,
        title,
        description,
        tags,
        item_ids_per_color,
        additional_images_src
    )
VALUES
    (
        'bundle-1',
        'Vibrant Dress Collection',
        'A charming selection of colorful dresses. Perfect for those who love variety in their wardrobe. Each piece adds elegance and versatility.',
        '{"type":"dress","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-2','kit-7','kit-12'],
        NULL
    ),
    (
        'bundle-2',
        'Sunny Day Dresses',
        'This set brings together light and vibrant dresses. Ideal for warm days and cheerful moments.',
        '{"type":"dress","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-49','kit-8','kit-15','kit-4'],
        NULL
    ),
    (
        'bundle-3',
        'Twilight Dress Set',
        'A graceful mix of modest dresses in deep hues. Crafted for comfort while maintaining elegance.',
        '{"type":"dress","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-14','kit-17','kit-13'],
        NULL
    ),
    (
        'bundle-4',
        'Radiant Wardrobe Dresses',
        'Bright dresses full of personality. These garments are a delightful addition to your wardrobe.',
        '{"type":"dress","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-30','kit-31','kit-16'],
        NULL
    ),
    (
        'bundle-5',
        'Occasion Wear Dresses',
        'An elegant mix of dresses that combine bold colors and unique styles. Perfect for special occasions.',
        '{"type":"dress","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-32','kit-39','kit-44'],
        NULL
    ),
    (
        'bundle-6',
        'Everyday Charm Dresses',
        'This collection offers soft shades and bright tones for versatile dressing. Each dress adds charm.',
        '{"type":"dress","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-11','kit-10'],
        NULL
    ),
    (
        'bundle-7',
        'Classic Shirt Set',
        'A mix of casual and smart shirts for everyday wear. Comfortable fabrics meet stylish designs.',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-21','kit-22'],
        NULL
    ),
    (
        'bundle-8',
        'Color Pop Shirts',
        'A colorful shirt set, versatile enough for layering or wearing alone. Great for casual outfits.',
        '{"type":"shirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-5','kit-1','kit-40','kit-46'],
        NULL
    ),
    (
        'bundle-9',
        'Statement Tops',
        'This set combines rich shades for unique looks. Designed to add flair to everyday wear.',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-45a','kit-47','kit-42'],
        NULL
    ),
    (
        'bundle-10',
        'Active Essentials Pants',
        'Durable and stylish pants for many occasions. From sporty to smart, this set has you covered.',
        '{"type":"pants","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-18','kit-19'],
        NULL
    ),
    (
        'bundle-11',
        'Urban Edge Pants',
        'A bold selection of pants in dark and vivid shades. Designed for comfort and versatility.',
        '{"type":"pants","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-20','kit-25','kit-23'],
        NULL
    ),
    (
        'bundle-12',
        'Smart Fit Pants',
        'This set offers a balance of casual and formal pants. Ideal for building versatile outfits.',
        '{"type":"pants","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-48','kit-24'],
        NULL
    ),
    (
        'bundle-13',
        'Graceful Skirts',
        'A pretty collection of skirts with unique colors. Easy to pair with many tops.',
        '{"type":"skirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-6a','kit-33','kit-38'],
        NULL
    ),
    (
        'bundle-14',
        'Modern Skirts',
        'Stylish skirts in versatile colors. Great for both casual and formal looks.',
        '{"type":"skirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-34','kit-35b'],
        NULL
    ),
    (
        'bundle-15',
        'Neutral Toned Skirts',
        'This set mixes neutral shades for classic outfit bases. Comfortable and timeless.',
        '{"type":"skirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-3b','kit-45b'],
        NULL
    ),
    (
        'bundle-16',
        'Striking Jackets',
        'A versatile set of jackets in striking tones. Each piece makes a statement in style.',
        '{"type":"jacket","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-5b','kit-35a','kit-41'],
        NULL
    ),
    (
        'bundle-17',
        'Seasonal Jackets',
        'This jacket set combines rich hues and sturdy fabrics. Great for cooler seasons.',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-36','kit-26'],
        NULL
    ),
    (
        'bundle-18',
        'Neutral Jackets',
        'Neutral-toned jackets that add class and warmth. Perfect layering choices.',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-28','kit-27','kit-3a'],
        NULL
    ),
    (
        'bundle-19',
        'Timeless Coats',
        'Classic coats that bring elegance and practicality. A timeless choice for every wardrobe.',
        '{"type":"jacket","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-43'],
        NULL
    ),
    (
        'bundle-20',
        'Bold Outerwear',
        'A colorful mix of coats for stylish outerwear. Designed to make bold statements.',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-27'],
        NULL
    ),
    (
        'bundle-21',
        'Everyday Tops',
        'A playful set of tops in various shades. Ideal for layering and everyday looks.',
        '{"type":"shirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-40','kit-46'],
        NULL
    ),
    (
        'bundle-22',
        'Versatile Tops',
        'These tops balance classic and casual tones. Great for versatile daily wear.',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-45a','kit-47'],
        NULL
    ),
    (
        'bundle-23',
        'Elegant Suits',
        'Sophisticated suits in deep tones. Perfect for formal occasions or bold statements.',
        '{"type":"jacket","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-29','kit-37'],
        NULL
    ),
    (
        'bundle-24',
        'Lightweight Poncho',
        'Lightweight and airy poncho styles. A cozy yet stylish option for layering.',
        '{"type":"shirt","is_modest":false,"collection":"opening"}',
        ARRAY ['kit-50'],
        NULL
    ),
    (
        'bundle-25',
        'Graceful Shawls',
        'Graceful shawls in neutral and rich hues. Easy to pair with different outfits.',
        '{"type":"shirt","is_modest":true,"collection":"opening"}',
        ARRAY ['kit-6b','kit-9'],
        NULL
    );

INSERT INTO
    items (
        id,
        bundle_id,
        color,
        src,
        style_tags,
        outfit_variations_ids
    )
VALUES
    (
        'kit-1',
        'bundle-8',
        'purple',
        '/placeholders/outfitPic1.jpg',
        'casual',
        NULL
    ),
    (
        'kit-2',
        'bundle-1',
        'blue',
        '/placeholders/outfitPic2.jpg',
        'formal',
        NULL
    ),
    (
        'kit-3a',
        'bundle-18',
        'brown',
        '/placeholders/outfitPic3.jpg',
        'goth',
        NULL
    ),
    (
        'kit-3b',
        'bundle-15',
        'brown',
        '/placeholders/outfitPic3.jpg',
        'cute',
        NULL
    ),
    (
        'kit-4',
        'bundle-2',
        'blue',
        '/placeholders/outfitPic4.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-5',
        'bundle-8',
        'red',
        '/placeholders/outfitPic5.jpg',
        'casual',
        NULL
    ),
    (
        'kit-5b',
        'bundle-16',
        'red',
        '/placeholders/outfitPic5.jpg',
        'formal',
        NULL
    ),
    (
        'kit-6a',
        'bundle-13',
        'brown',
        '/placeholders/outfitPic6.jpg',
        'cottage core',
        NULL
    ),
    (
        'kit-6b',
        'bundle-25',
        'brown',
        '/placeholders/outfitPic6.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-7',
        'bundle-1',
        'white',
        '/placeholders/outfitPic7.jpg',
        'casual',
        NULL
    ),
    (
        'kit-8',
        'bundle-2',
        'pink',
        '/placeholders/outfitPic8.jpg',
        'cute',
        NULL
    ),
    (
        'kit-9',
        'bundle-25',
        'purple',
        '/placeholders/outfitPic9.jpg',
        'casual',
        NULL
    ),
    (
        'kit-10',
        'bundle-6',
        'orange',
        '/placeholders/outfitPic10.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-11',
        'bundle-6',
        'blue',
        '/placeholders/outfitPic11.jpg',
        'casual',
        NULL
    ),
    (
        'kit-12',
        'bundle-1',
        'green',
        '/placeholders/outfitPic12.jpg',
        'cottage core',
        NULL
    ),
    (
        'kit-13',
        'bundle-3',
        'black',
        '/placeholders/outfitPic13.jpg',
        'goth',
        NULL
    ),
    (
        'kit-14',
        'bundle-3',
        'purple',
        '/placeholders/outfitPic14.jpg',
        'casual',
        NULL
    ),
    (
        'kit-15',
        'bundle-2',
        'yellow',
        '/placeholders/outfitPic15.jpg',
        'sport',
        NULL
    ),
    (
        'kit-16',
        'bundle-4',
        'black',
        '/placeholders/outfitPic16.jpg',
        'formal',
        NULL
    ),
    (
        'kit-17',
        'bundle-3',
        'white',
        '/placeholders/outfitPic17.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-18',
        'bundle-10',
        'blue',
        '/placeholders/outfitPic18.jpg',
        'casual',
        NULL
    ),
    (
        'kit-19',
        'bundle-10',
        'black',
        '/placeholders/outfitPic19.jpg',
        'formal',
        NULL
    ),
    (
        'kit-20',
        'bundle-11',
        'blue',
        '/placeholders/outfitPic20.jpg',
        'sport',
        NULL
    ),
    (
        'kit-21',
        'bundle-7',
        'blue',
        '/placeholders/outfitPic21.jpg',
        'casual',
        NULL
    ),
    (
        'kit-22',
        'bundle-7',
        'white',
        '/placeholders/outfitPic22.jpg',
        'formal',
        NULL
    ),
    (
        'kit-23',
        'bundle-11',
        'green',
        '/placeholders/outfitPic23.jpg',
        'sport',
        NULL
    ),
    (
        'kit-24',
        'bundle-12',
        'blue',
        '/placeholders/outfitPic24.jpg',
        'casual',
        NULL
    ),
    (
        'kit-25',
        'bundle-11',
        'purple',
        '/placeholders/outfitPic25.jpg',
        'cute',
        NULL
    ),
    (
        'kit-26',
        'bundle-17',
        'brown',
        '/placeholders/outfitPic26.jpg',
        'formal',
        NULL
    ),
    (
        'kit-27',
        'bundle-18',
        'white',
        '/placeholders/outfitPic27.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-28',
        'bundle-18',
        'black',
        '/placeholders/outfitPic28.jpg',
        'goth',
        NULL
    ),
    (
        'kit-29',
        'bundle-23',
        'red',
        '/placeholders/outfitPic29.jpg',
        'casual',
        NULL
    ),
    (
        'kit-30',
        'bundle-4',
        'purple',
        '/placeholders/outfitPic30.jpg',
        'formal',
        NULL
    ),
    (
        'kit-31',
        'bundle-4',
        'brown',
        '/placeholders/outfitPic31.jpg',
        'sport',
        NULL
    ),
    (
        'kit-32',
        'bundle-5',
        'green',
        '/placeholders/outfitPic32.jpg',
        'cute',
        NULL
    ),
    (
        'kit-33',
        'bundle-13',
        'green',
        '/placeholders/outfitPic33.jpg',
        'casual',
        NULL
    ),
    (
        'kit-34',
        'bundle-14',
        'black',
        '/placeholders/outfitPic34.jpg',
        'goth',
        NULL
    ),
    (
        'kit-35a',
        'bundle-16',
        'brown',
        '/placeholders/outfitPic35.jpg',
        'formal',
        NULL
    ),
    (
        'kit-35b',
        'bundle-14',
        'brown',
        '/placeholders/outfitPic35.jpg',
        'sport',
        NULL
    ),
    (
        'kit-36',
        'bundle-17',
        'red',
        '/placeholders/outfitPic36.jpg',
        'casual',
        NULL
    ),
    (
        'kit-37',
        'bundle-23',
        'green',
        '/placeholders/outfitPic37.jpg',
        'formal',
        NULL
    ),
    (
        'kit-38',
        'bundle-13',
        'black',
        '/placeholders/outfitPic38.jpg',
        'goth',
        NULL
    ),
    (
        'kit-39',
        'bundle-5',
        'black',
        '/placeholders/outfitPic39.jpg',
        'casual',
        NULL
    ),
    (
        'kit-40',
        'bundle-8',
        'yellow',
        '/placeholders/outfitPic40.jpg',
        'cute',
        NULL
    ),
    (
        'kit-41',
        'bundle-16',
        'black',
        '/placeholders/outfitPic41.jpg',
        'goth',
        NULL
    ),
    (
        'kit-42',
        'bundle-9',
        'blue',
        '/placeholders/outfitPic42.jpg',
        'casual',
        NULL
    ),
    (
        'kit-43',
        'bundle-19',
        'purple',
        '/placeholders/outfitPic43.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-44',
        'bundle-5',
        'pink',
        '/placeholders/outfitPic44.jpg',
        'cute',
        NULL
    ),
    (
        'kit-45a',
        'bundle-9',
        'black',
        '/placeholders/outfitPic45.jpg',
        'sport',
        NULL
    ),
    (
        'kit-45b',
        'bundle-15',
        'black',
        '/placeholders/outfitPic45.jpg',
        'casual',
        NULL
    ),
    (
        'kit-46',
        'bundle-8',
        'blue',
        '/placeholders/outfitPic46.jpg',
        'formal',
        NULL
    ),
    (
        'kit-47',
        'bundle-9',
        'red',
        '/placeholders/outfitPic47.jpg',
        'casual',
        NULL
    ),
    (
        'kit-48',
        'bundle-12',
        'black',
        '/placeholders/outfitPic48.jpg',
        'goth',
        NULL
    ),
    (
        'kit-49',
        'bundle-2',
        'white',
        '/placeholders/outfitPic49.jpg',
        'ethereal',
        NULL
    ),
    (
        'kit-50',
        'bundle-24',
        'white',
        '/placeholders/outfitPic50.jpg',
        'casual',
        NULL
    );

--=============================================================================================
INSERT INTO outfit_variations (id, item_id, png_src, x, y, scale)
VALUES
('outfit-1-1', 'kit-1', '/outfits/outfitVariations/1.png', 0, 0, 1),
('outfit-1-2', 'kit-1', '/outfits/outfitVariations/6.png', 0, 0, 1),
('outfit-3a-1', 'kit-3a', '/outfits/outfitVariations/2.png', 0, 0, 1),
('outfit-3a-2', 'kit-3a', '/outfits/outfitVariations/3.png', 0, 0, 1),
('outfit-3b-1', 'kit-3b', '/outfits/outfitVariations/2.png', 0, 0, 1),
('outfit-3b-2', 'kit-3b', '/outfits/outfitVariations/3.png', 0, 0, 1),
('outfit-5a-1', 'kit-5', '/outfits/outfitVariations/4.png', 0, 0, 1),
('outfit-5a-2', 'kit-5', '/outfits/outfitVariations/5.png', 0, 0, 1),
('outfit-5b-1', 'kit-5b', '/outfits/outfitVariations/4.png', 0, 0, 1),
('outfit-5b-2', 'kit-5b', '/outfits/outfitVariations/5.png', 0, 0, 1),
('outfit-6a-1', 'kit-6a', '/outfits/outfitVariations/1.png', 0, 0, 1),
('outfit-6a-2', 'kit-6a', '/outfits/outfitVariations/6.png', 0, 0, 1),
('outfit-6b-1', 'kit-6b', '/outfits/outfitVariations/1.png', 0, 0, 1),
('outfit-6b-2', 'kit-6b', '/outfits/outfitVariations/6.png', 0, 0, 1),
('outfit-9-1', 'kit-9', '/outfits/outfitVariations/9.png', 0, 0, 1),
('outfit-28b-1', 'kit-28', '/outfits/outfitVariations/2.png', 0, 0, 1),
('outfit-28b-2', 'kit-28', '/outfits/outfitVariations/3.png', 0, 0, 1),
('outfit-35-1', 'kit-35a', '/outfits/outfitVariations/12.png', 0, 0, 1),
('outfit-35-2', 'kit-35a', '/outfits/outfitVariations/13.png', 0, 0, 1),
('outfit-35b-1', 'kit-35b', '/outfits/outfitVariations/12.png', 0, 0, 1),
('outfit-35b-2', 'kit-35b', '/outfits/outfitVariations/13.png', 0, 0, 1),
('outfit-45a-1', 'kit-45a', '/outfits/outfitVariations/10.png', 0, 0, 1),
('outfit-45b-1', 'kit-45b', '/outfits/outfitVariations/10.png', 0, 0, 1),
('outfit-13-1', 'kit-13', '/outfits/outfitVariations/12.png', 104, 84, 0.75),
('outfit-14-1', 'kit-14', '/outfits/outfitVariations/1.png', 104, 64, 1.05),
('outfit-2-1', 'kit-2', '/outfits/outfitVariations/2.png', 104, 50, 1.1),
('outfit-2-2', 'kit-2', '/outfits/outfitVariations/3.png', 104, 56, 1.1),
('outfit-8-1', 'kit-8', '/outfits/outfitVariations/7.png', 102, 60, 1.05),
('outfit-14-2', 'kit-14', '/outfits/outfitVariations/6.png', 104, 72, 1.1),
('outfit-8-2', 'kit-8', '/outfits/outfitVariations/8.png', 102, 63, 1.05),
('outfit-4-1', 'kit-4', '/outfits/outfitVariations/4.png', 108, 62, 1.05),
('outfit-15-1', 'kit-15', '/outfits/outfitVariations/2.png', 106, 52, 1.05),
('outfit-4-2', 'kit-4', '/outfits/outfitVariations/5.png', 100, 70, 1.1),
('outfit-7-1', 'kit-7', '/outfits/outfitVariations/7.png', 106, 64, 1.05),
('outfit-7-2', 'kit-7', '/outfits/outfitVariations/8.png', 102, 66, 1.05),
('outfit-10-1', 'kit-10', '/outfits/outfitVariations/10.png', 106, 80, 1),
('outfit-11a-1', 'kit-11', '/outfits/outfitVariations/11.png', 104, 78, 1),
('outfit-11b-1', 'kit-11', '/outfits/outfitVariations/11.png', 102, 84, 1),
('outfit-12-1', 'kit-12', '/outfits/outfitVariations/12.png', 102, 86, 0.75),
('outfit-15-2', 'kit-15', '/outfits/outfitVariations/3.png', 102, 56, 1.1),
('outfit-12-2', 'kit-12', '/outfits/outfitVariations/13.png', 102, 52, 1.05),
('outfit-13-2', 'kit-13', '/outfits/outfitVariations/13.png', 102, 64, 1.1);

insert into
    order_items (item_id, color, size, price)
values
    (
        'kit-1',
        'white',
        'm',
        50.00
    ),
    (
        'kit-2',
        'black',
        'l',
        80.00
    ),
    (
        'kit-1',
        'blue',
        's',
        65.00
    ),
    (
        'kit-4',
        'red',
        'xl',
        70.00
    ),
    (
        'kit-1',
        'green',
        'm',
        60.00
    ),
    (
        'kit-1',
        'yellow',
        'm',
        55.00
    ),
    (
        'kit-7',
        'orange',
        's',
        45.00
    ),
    (
        'kit-8',
        'pink',
        'xl',
        85.00
    ),
    (
        'kit-9',
        'purple',
        'l',
        75.00
    ),
    (
        'kit-10',
        'brown',
        's',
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