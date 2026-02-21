-- Seed data for e-commerce
INSERT INTO categories (id, name) VALUES (uuid_generate_v4(), 'Electronics');
INSERT INTO categories (id, name) VALUES (uuid_generate_v4(), 'Books');
INSERT INTO categories (id, name) VALUES (uuid_generate_v4(), 'Clothing');

-- Sample products
INSERT INTO products (title, description, price, stock, category_id)
VALUES
('Smartphone X', 'A flagship smartphone', 799.99, 50, (SELECT id FROM categories WHERE name='Electronics' LIMIT 1)),
('Wireless Headphones', 'Noise-cancelling headphones', 199.99, 120, (SELECT id FROM categories WHERE name='Electronics' LIMIT 1)),
('Learning Node.js', 'A book about Node.js', 29.99, 200, (SELECT id FROM categories WHERE name='Books' LIMIT 1));
