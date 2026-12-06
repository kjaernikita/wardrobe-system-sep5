CREATE ROLE wardrobe_api LOGIN PASSWORD 'YOUR_NEW_PASSWORD';

GRANT CONNECT ON DATABASE wardrobe TO wardrobe_api;
GRANT USAGE ON SCHEMA wardrobe TO wardrobe_api;
GRANT SELECT ON wardrobe.wardrobe, wardrobe.clothing_item TO wardrobe_api;

GRANT INSERT (clothing_item_name, wardrobe_id)
ON wardrobe.clothing_item TO wardrobe_api;

GRANT USAGE ON SEQUENCE wardrobe.clothing_item_clothing_item_id_seq
TO wardrobe_api;

GRANT SELECT ON wardrobe.outfit,
                wardrobe.outfit_clothing_item
TO wardrobe_api;

GRANT UPDATE (is_favourite)
ON wardrobe.outfit TO wardrobe_api;