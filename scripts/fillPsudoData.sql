DELETE FROM orderItems;

DELETE FROM outfitLayers;

DELETE FROM orders;

DELETE FROM outfits;

DELETE FROM outfitVariations;

DELETE FROM SewingKitItems;

DELETE FROM shopItemBundles;

DELETE FROM tools;

DELETE FROM users;

INSERT INTO
    users (
        id,
        name,
        email,
        favorites,
        ownedItems,
        ownedTools
    )
VALUES
    (
        'user1',
        'John Doe',
        'john@example.com',
        '{"favorite1", "favorite2", "favorite3"}',
        '{"item1", "item2", "item3"}',
        '{"tool1", "tool2", "tool3"}'
    ),
    (
        'user2',
        'Jane Smith',
        'jane@example.com',
        '{"favorite4", "favorite5", "favorite6"}',
        '{"item4", "item5", "item6"}',
        '{"tool4", "tool5", "tool6"}'
    ),
    (
        'user3',
        'Alice Johnson',
        'alice@example.com',
        '{"favorite7", "favorite8", "favorite9"}',
        '{"item7", "item8", "item9"}',
        '{"tool7", "tool8", "tool9"}'
    ),
    (
        'user4',
        'Bob Brown',
        'bob@example.com',
        '{"favorite10", "favorite11", "favorite12"}',
        '{"item10", "item11", "item12"}',
        '{"tool10", "tool11", "tool12"}'
    ),
    (
        'user5',
        'Emma Davis',
        'emma@example.com',
        '{"favorite13", "favorite14", "favorite15"}',
        '{"item13", "item14", "item15"}',
        '{"tool13", "tool14", "tool15"}'
    ),
    (
        'user6',
        'Michael Wilson',
        'michael@example.com',
        '{"favorite16", "favorite17", "favorite18"}',
        '{"item16", "item17", "item18"}',
        '{"tool16", "tool17", "tool18"}'
    ),
    (
        'user7',
        'Sophia Martinez',
        'sophia@example.com',
        '{"favorite19", "favorite20", "favorite21"}',
        '{"item19", "item20", "item21"}',
        '{"tool19", "tool20", "tool21"}'
    ),
    (
        'user8',
        'Liam Taylor',
        'liam@example.com',
        '{"favorite22", "favorite23", "favorite24"}',
        '{"item22", "item23", "item24"}',
        '{"tool22", "tool23", "tool24"}'
    ),
    (
        'user9',
        'Olivia Anderson',
        'olivia@example.com',
        '{"favorite25", "favorite26", "favorite27"}',
        '{"item25", "item26", "item27"}',
        '{"tool25", "tool26", "tool27"}'
    ),
    (
        'user10',
        'William Thomas',
        'william@example.com',
        '{"favorite28", "favorite29", "favorite30"}',
        '{"item28", "item29", "item30"}',
        '{"tool28", "tool29", "tool30"}'
    );

INSERT INTO
    tools (
        title,
        basePrice,
        markupPrice,
        src,
        isNegotiable,
        inStock,
        orderLink
    )
VALUES
    (
        'Scissors',
        10,
        5,
        'scissors.jpg',
        TRUE,
        100,
        'scissors_order'
    ),
    (
        'Needle',
        5,
        3,
        'needle.jpg',
        TRUE,
        200,
        'needle_order'
    ),
    (
        'Thread',
        3,
        2,
        'thread.jpg',
        TRUE,
        150,
        'thread_order'
    ),
    (
        'Measuring Tape',
        8,
        4,
        'measuring_tape.jpg',
        TRUE,
        80,
        'measuring_tape_order'
    ),
    (
        'Sewing Machine',
        200,
        100,
        'sewing_machine.jpg',
        FALSE,
        50,
        'sewing_machine_order'
    ),
    (
        'Iron',
        15,
        10,
        'iron.jpg',
        TRUE,
        120,
        'iron_order'
    ),
    ('Pins', 2, 1, 'pins.jpg', TRUE, 300, 'pins_order'),
    (
        'Fabric Scissors',
        12,
        6,
        'fabric_scissors.jpg',
        TRUE,
        90,
        'fabric_scissors_order'
    ),
    (
        'Cutting Mat',
        20,
        15,
        'cutting_mat.jpg',
        TRUE,
        70,
        'cutting_mat_order'
    ),
    (
        'Seam Ripper',
        4,
        2,
        'seam_ripper.jpg',
        TRUE,
        180,
        'seam_ripper_order'
    );

INSERT INTO
    shopItemBundles (
        id,
        title,
        toolsNeeded,
        fabricType,
        fabricLength,
        tags,
        colors,
        additionalImagesSrc
    )
VALUES
    (
        'bundle1',
        'Summer Dress Bundle',
        '{"Scissors", "Needle", "Thread"}',
        'Cotton',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "Dress", "isModest": true, "collection": "Summer"}',
        '{"white", "blue", "pink"}',
        '{"image1.jpg", "image2.jpg", "image3.jpg"}'
    ),
    (
        'bundle2',
        'Winter Coat Bundle',
        '{"Scissors", "Thread", "Fabric Scissors"}',
        'Wool',
        '{"xs": 2, "s": 3, "m": 4, "l": 5, "xl": 6, "xxl": 7, "xxxl": 8}',
        '{"type": "Jacket", "isModest": false, "collection": "Winter"}',
        '{"black", "gray", "blue"}',
        '{"image4.jpg", "image5.jpg", "image6.jpg"}'
    ),
    (
        'bundle3',
        'Formal Suit Bundle',
        '{"Scissors", "Needle", "Thread"}',
        'Polyester',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "Suit", "isModest": true, "collection": "Formal"}',
        '{"black", "navy", "gray"}',
        '{"image7.jpg", "image8.jpg", "image9.jpg"}'
    ),
    (
        'bundle4',
        'Summer Shirt Bundle',
        '{"Scissors", "Needle", "Thread"}',
        'Cotton',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "Shirt", "isModest": true, "collection": "Summer"}',
        '{"white", "blue", "green"}',
        '{"image10.jpg", "image11.jpg", "image12.jpg"}'
    ),
    (
        'bundle5',
        'Casual Skirt Bundle',
        '{"Scissors", "Needle", "Thread"}',
        'Linen',
        '{"xs": 1, "s": 2, "m": 3, "l": 4, "xl": 5, "xxl": 6, "xxxl": 7}',
        '{"type": "Skirt", "isModest": false, "collection": "Casual"}',
        '{"black", "brown", "gray"}',
        '{"image13.jpg", "image14.jpg", "image15.jpg"}'
    );

INSERT INTO
    SewingKitItems (
        id,
        bundleId,
        color,
        customHex,
        src,
        styleTags,
        outfitVariationsIds
    )
VALUES
    (
        'kit1',
        'bundle1',
        'white',
        '#ffffff',
        '/placeholders/outfitPic1.jpg',
        '{"Casual", "Formal"}',
        '{"variation1", "variation2"}'
    ),
    (
        'kit2',
        'bundle2',
        'black',
        '#000000',
        '/placeholders/outfitPic2.jpg',
        '{"Formal", "Casual"}',
        '{"variation3", "variation4"}'
    ),
    (
        'kit3',
        'bundle3',
        'blue',
        '#0000ff',
        '/placeholders/outfitPic3.jpg',
        '{"Formal", "Casual"}',
        '{"variation5", "variation6"}'
    ),
    (
        'kit4',
        'bundle4',
        'red',
        '#ff0000',
        '/placeholders/outfitPic4.jpg',
        '{"Casual"}',
        '{"variation7", "variation8"}'
    ),
    (
        'kit5',
        'bundle5',
        'green',
        '#008000',
        '/placeholders/outfitPic5.jpg',
        '{"Casual"}',
        '{"variation9", "variation10"}'
    ),
    (
        'kit6',
        'bundle1',
        'yellow',
        '#ffff00',
        '/placeholders/outfitPic1.jpg',
        '{"Casual"}',
        '{"variation11", "variation12"}'
    ),
    (
        'kit7',
        'bundle2',
        'orange',
        '#ffa500',
        '/placeholders/outfitPic2.jpg',
        '{"Casual"}',
        '{"variation13", "variation14"}'
    ),
    (
        'kit8',
        'bundle3',
        'pink',
        '#ffc0cb',
        '/placeholders/outfitPic3.jpg',
        '{"Formal"}',
        '{"variation15", "variation16"}'
    ),
    (
        'kit9',
        'bundle4',
        'purple',
        '#800080',
        '/placeholders/outfitPic4.jpg',
        '{"Casual"}',
        '{"variation17", "variation18"}'
    ),
    (
        'kit10',
        'bundle5',
        'brown',
        '#a52a2a',
        '/placeholders/outfitPic5.jpg',
        '{"Casual"}',
        '{"variation19", "variation20"}'
    );

INSERT INTO
    outfitVariations (id, itemId, color, pngSrc, x, y)
VALUES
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

INSERT INTO
    outfits (id, creatorId, dateOfCreation)
VALUES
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

INSERT INTO
    outfitLayers (outfitId, variationId)
VALUES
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

INSERT INTO
    orderItems (sewingKitId, color, size, tools, price)
VALUES
    (
        'kit1',
        'white',
        'M',
        '{"Scissors", "Needle", "Thread"}',
        50.00
    ),
    (
        'kit2',
        'black',
        'L',
        '{"Scissors", "Thread", "Fabric Scissors"}',
        80.00
    ),
    (
        'kit3',
        'blue',
        'S',
        '{"Scissors", "Needle", "Thread"}',
        65.00
    ),
    (
        'kit4',
        'red',
        'XL',
        '{"Scissors", "Needle", "Thread"}',
        70.00
    ),
    (
        'kit5',
        'green',
        'M',
        '{"Scissors", "Needle", "Thread"}',
        60.00
    ),
    (
        'kit6',
        'yellow',
        'M',
        '{"Scissors", "Needle", "Thread"}',
        55.00
    ),
    (
        'kit7',
        'orange',
        'S',
        '{"Scissors", "Needle", "Thread"}',
        45.00
    ),
    (
        'kit8',
        'pink',
        'XL',
        '{"Scissors", "Thread", "Fabric Scissors"}',
        85.00
    ),
    (
        'kit9',
        'purple',
        'L',
        '{"Scissors", "Needle", "Thread"}',
        75.00
    ),
    (
        'kit10',
        'brown',
        'S',
        '{"Scissors", "Needle", "Thread"}',
        65.00
    );

INSERT INTO
    orders (
        id,
        couponCode,
        totalPrice,
        date,
        status,
        trackingCode,
        deliveryAddress,
        isGift,
        userId
    )
VALUES
    (
        'order1',
        'SALE2024',
        100.00,
        '2024-05-01',
        'Shipped',
        'TRK20240501',
        '123 Main St, City, Country',
        FALSE,
        'user1'
    ),
    (
        'order2',
        NULL,
        160.00,
        '2024-05-02',
        'Processing',
        NULL,
        '456 Elm St, City, Country',
        TRUE,
        'user2'
    ),
    (
        'order3',
        'SUMMER25',
        130.00,
        '2024-05-03',
        'Delivered',
        'TRK20240503',
        '789 Oak St, City, Country',
        FALSE,
        'user3'
    ),
    (
        'order4',
        'SPRINGSALE',
        140.00,
        '2024-05-04',
        'Cancelled',
        NULL,
        '101 Pine St, City, Country',
        FALSE,
        'user4'
    ),
    (
        'order5',
        'HOLIDAY50',
        120.00,
        '2024-05-05',
        'Shipped',
        'TRK20240505',
        '222 Maple St, City, Country',
        TRUE,
        'user5'
    ),
    (
        'order6',
        NULL,
        110.00,
        '2024-05-06',
        'Processing',
        NULL,
        '333 Cedar St, City, Country',
        FALSE,
        'user6'
    ),
    (
        'order7',
        'FALLSALE',
        90.00,
        '2024-05-07',
        'Delivered',
        'TRK20240507',
        '444 Walnut St, City, Country',
        FALSE,
        'user7'
    ),
    (
        'order8',
        NULL,
        170.00,
        '2024-05-08',
        'Cancelled',
        NULL,
        '555 Birch St, City, Country',
        TRUE,
        'user8'
    ),
    (
        'order9',
        'WINTER20',
        150.00,
        '2024-05-09',
        'Shipped',
        'TRK20240509',
        '666 Pineapple St, City, Country',
        FALSE,
        'user9'
    ),
    (
        'order10',
        NULL,
        130.00,
        '2024-05-10',
        'Processing',
        NULL,
        '777 Strawberry St, City, Country',
        FALSE,
        'user10'
    );