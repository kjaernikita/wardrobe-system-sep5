CREATE ROLE wardrobe_api LOGIN PASSWORD 'YOUR_NEW_PASSWORD';

GRANT CONNECT ON DATABASE wardrobe TO wardrobe_api;
GRANT USAGE ON SCHEMA wardrobe TO wardrobe_api;
GRANT SELECT ON wardrobe.wardrobe, wardrobe.clothing_item TO wardrobe_api;

GRANT INSERT (clothing_item_name, wardrobe_id, clothing_category_id, colour)
ON wardrobe.clothing_item TO wardrobe_api;

GRANT USAGE ON SEQUENCE wardrobe.clothing_item_clothing_item_id_seq
TO wardrobe_api;

GRANT SELECT ON wardrobe.outfit,
                wardrobe.outfit_clothing_item,
                wardrobe.clothing_category
TO wardrobe_api;

GRANT UPDATE (is_favourite)
ON wardrobe.outfit TO wardrobe_api;

INSERT INTO wardrobe.clothing_category (category_name)
SELECT options.name
FROM (VALUES ('top'), ('bottom'), ('dress'), ('outerwear'),
             ('shoes'), ('accessory'), ('trousers')) AS options(name)
WHERE NOT EXISTS (
    SELECT 1
    FROM wardrobe.clothing_category AS existing
    WHERE lower(existing.category_name) = options.name
);