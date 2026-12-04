WITH new_style AS (
    INSERT INTO wardrobe.style (style_name)
    VALUES ('Casual')
    RETURNING style_id
),
new_user AS (
    INSERT INTO wardrobe."User" (first_name, last_name, style_id)
    SELECT 'Test', 'User', style_id
    FROM new_style
    RETURNING user_id
),
new_wardrobe AS (
    INSERT INTO wardrobe.wardrobe (wardrobe_name, user_id)
    SELECT 'My Wardrobe', user_id
    FROM new_user
    RETURNING wardrobe_id, user_id
),
new_items AS (
    INSERT INTO wardrobe.clothing_item (clothing_item_name, wardrobe_id)
    SELECT item.name, w.wardrobe_id
    FROM new_wardrobe AS w
    CROSS JOIN (VALUES
        ('Black Jacket'),
        ('Blue Jeans'),
        ('White Sneakers')
    ) AS item(name)
    RETURNING clothing_item_name, wardrobe_id
)
SELECT w.user_id, w.wardrobe_id, i.clothing_item_name
FROM new_wardrobe AS w
JOIN new_items AS i USING (wardrobe_id);

-- Demo outfits for user 1
INSERT INTO wardrobe.outfit (outfit_name, user_id)
VALUES
    ('Everyday Casual', 1),
    ('Weekend Outfit', 1);

-- Add clothing items to the demo user's wardrobe.
INSERT INTO wardrobe.clothing_item (clothing_item_name, wardrobe_id)
SELECT demo.item_name, w.wardrobe_id
FROM wardrobe.wardrobe AS w
CROSS JOIN (VALUES
    ('White T-shirt'),
    ('Black T-shirt'),
    ('Navy polo shirt'),
    ('White Oxford shirt'),
    ('Light blue shirt'),
    ('Beige linen shirt'),
    ('Grey wool sweater'),
    ('Burgundy cardigan'),
    ('Dark green hoodie'),
    ('Navy blazer'),
    ('Beige trench coat'),
    ('Black winter coat'),
    ('Dark blue jeans'),
    ('Beige chinos'),
    ('Black dress trousers'),
    ('Olive cargo trousers'),
    ('Brown leather boots'),
    ('Black loafers'),
    ('Black leather belt'),
    ('Grey wool scarf')
) AS demo(item_name)
WHERE w.user_id = 1
  AND NOT EXISTS (
      SELECT 1
      FROM wardrobe.clothing_item AS existing
      WHERE existing.wardrobe_id = w.wardrobe_id
        AND existing.clothing_item_name = demo.item_name
  )
RETURNING clothing_item_name;