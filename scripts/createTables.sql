DROP TABLE IF EXISTS users CASCADE;
CREATE TABLE users(
    id TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    favorites TEXT[],
    ownedItems TEXT[],
    ownedTools TEXT[],
    PRIMARY KEY (id)
);

DROP TABLE IF EXISTS tools CASCADE;
CREATE TABLE tools(
    id SERIAL,
    title TEXT NOT NULL,
    basePrice INT NOT NULL,
    markupPrice INT NOT NULL,
    src TEXT,
    isNegotiable BOOLEAN NOT NULL,
    inStock INT,
    orderLink TEXT,
    PRIMARY KEY (id)
);

DROP TYPE IF EXISTS FabricTypes CASCADE;
CREATE TYPE FabricTypes AS ENUM (
    'Cotton',
    'Polyester',
    'Wool',
    'Silk',
    'Linen',
    'Nylon'
);

DROP TYPE IF EXISTS GarmentTypes CASCADE;
CREATE TYPE GarmentTypes AS ENUM (
    'Shirt',
    'Pants',
    'Dress',
    'Skirt',
    'Jacket',
    'Shorts'
);

DROP TYPE IF EXISTS BasicColors CASCADE;
CREATE TYPE BasicColors AS ENUM (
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

DROP TYPE IF EXISTS GarmentStyles CASCADE;
CREATE TYPE GarmentStyles AS ENUM (
    'Casual',
    'Formal',
    'Sport',
    'Goth',
    'Cute',
    'Ethereal',
    'Cyberwear',
    'Cottage Core'
);

DROP TABLE IF EXISTS shopItemBundles CASCADE;
CREATE TABLE shopItemBundles (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    toolsNeeded TEXT[],
    fabricType FabricTypes,
    fabricLength JSONB,
    tags JSONB,
    colors TEXT[],
    additionalImagesSrc TEXT[]
);

DROP TABLE IF EXISTS SewingKitItems CASCADE;
CREATE TABLE SewingKitItems (
    id TEXT PRIMARY KEY,
    bundleId TEXT NOT NULL REFERENCES shopItemBundles(id) ON DELETE CASCADE,
    color BasicColors NOT NULL,
    customHex TEXT,
    src TEXT NOT NULL,
    styleTags GarmentStyles[],
    outfitVariationsIds TEXT[]
);

DROP TABLE IF EXISTS outfitVariations CASCADE;
CREATE TABLE outfitVariations (
    id TEXT PRIMARY KEY,
    itemId TEXT NOT NULL REFERENCES sewingKitItems(id),
    color basicColors NOT NULL,
    pngSrc TEXT NOT NULL,
    x INT NOT NULL,
    y INT NOT NULL
);

DROP TABLE IF EXISTS outfits CASCADE;
CREATE TABLE outfits (
    id TEXT PRIMARY KEY,
    creatorId TEXT NOT NULL REFERENCES users(id),
    dateOfCreation DATE NOT NULL
);

DROP TABLE IF EXISTS outfitLayers CASCADE;
CREATE TABLE outfitLayers (
    outfitId TEXT NOT NULL REFERENCES outfits(id),
    variationId TEXT NOT NULL REFERENCES outfitVariations(id),
    PRIMARY KEY (outfitId, variationId)
);

DROP TABLE IF EXISTS orderItems CASCADE;
CREATE TABLE orderItems (
    sewingKitId TEXT NOT NULL REFERENCES sewingKitItems(id),
    color basicColors NOT NULL,
    size TEXT NOT NULL,
    tools TEXT[],
    price NUMERIC(10, 2) NOT NULL,
    PRIMARY KEY (sewingKitId, color, size)
);

DROP TYPE IF EXISTS ShippingStatus CASCADE;
CREATE TYPE ShippingStatus AS ENUM (
    'Pending',
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled',
    'Complete',
    'Returned'
);

DROP TABLE IF EXISTS orders CASCADE;
CREATE TABLE orders (
    id TEXT PRIMARY KEY,
    couponCode TEXT,
    totalPrice NUMERIC(10, 2) NOT NULL,
    date DATE NOT NULL,
    status ShippingStatus NOT NULL,
    trackingCode TEXT,
    deliveryAddress TEXT,
    isGift BOOLEAN NOT NULL,
    userId TEXT NOT NULL REFERENCES users(id)
);

