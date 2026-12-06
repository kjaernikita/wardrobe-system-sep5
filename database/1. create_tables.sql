CREATE SCHEMA IF NOT EXISTS wardrobe;

CREATE TABLE wardrobe.style (
    style_id SERIAL PRIMARY KEY,
    style_name VARCHAR(200) NOT NULL
);

CREATE TABLE wardrobe.clothing_category (
    clothing_category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(200) NOT NULL
);

CREATE TABLE wardrobe."User" (
    user_id SERIAL PRIMARY KEY,
    first_name VARCHAR(200) NOT NULL,
    last_name VARCHAR(200) NOT NULL,
    style_id INTEGER NOT NULL,
    FOREIGN KEY (style_id) REFERENCES wardrobe.style(style_id)
);

CREATE TABLE wardrobe.wardrobe (
    wardrobe_id SERIAL PRIMARY KEY,
    wardrobe_name VARCHAR(200) NOT NULL,
    user_id INTEGER NOT NULL UNIQUE,
    FOREIGN KEY (user_id) REFERENCES wardrobe."User"(user_id)
);

CREATE TABLE wardrobe.outfit (
    outfit_id SERIAL PRIMARY KEY,
    outfit_name VARCHAR(200) NOT NULL,
    user_id INTEGER NOT NULL,
    is_favourite BOOLEAN NOT NULL DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES wardrobe."User"(user_id)
);

CREATE TABLE wardrobe.clothing_item (
    clothing_item_id SERIAL PRIMARY KEY,
    clothing_item_name VARCHAR(200) NOT NULL,
    wardrobe_id INTEGER NOT NULL,
    clothing_category_id INTEGER,
    colour TEXT,
    FOREIGN KEY (wardrobe_id) REFERENCES wardrobe.wardrobe(wardrobe_id),
    FOREIGN KEY (clothing_category_id)
        REFERENCES wardrobe.clothing_category(clothing_category_id)
);

CREATE TABLE wardrobe.outfit_clothing_item (
    outfit_id INTEGER,
    clothing_item_id INTEGER,
    PRIMARY KEY (outfit_id, clothing_item_id),
    FOREIGN KEY (outfit_id) REFERENCES wardrobe.outfit(outfit_id),
    FOREIGN KEY (clothing_item_id)
        REFERENCES wardrobe.clothing_item(clothing_item_id)
);
