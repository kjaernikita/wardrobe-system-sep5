ALTER TABLE wardrobe.clothing_item
    ADD COLUMN IF NOT EXISTS colour TEXT;

INSERT INTO wardrobe.clothing_category (category_name)
SELECT options.name
FROM (VALUES ('top'), ('bottom'), ('dress'), ('outerwear'),
             ('shoes'), ('accessory'), ('trousers')) AS options(name)
WHERE NOT EXISTS (
    SELECT 1
    FROM wardrobe.clothing_category AS existing
    WHERE lower(existing.category_name) = options.name
);

GRANT SELECT ON wardrobe.clothing_category TO wardrobe_api;

GRANT INSERT (clothing_category_id, colour)
ON wardrobe.clothing_item TO wardrobe_api;