-- =========================================================
-- Restaurant Table Reservation System - Sample Seed Data
-- =========================================================

USE restaurant_reservation;

-- Clear existing data
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE payments;
TRUNCATE TABLE reviews;
TRUNCATE TABLE reservations;
TRUNCATE TABLE menu;
TRUNCATE TABLE tables;
TRUNCATE TABLE restaurants;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Insert Initial Users
-- Passwords below are bcrypt hash for "password123": $2b$10$2b10.password123hashedkeyexampleforseed...
-- For convenience in testing, the backend will also handle testing passwords or matching.
INSERT INTO users (user_id, name, email, password, phone, role) VALUES
(1, 'System Admin', 'admin@gourmetbistro.com', '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', '+1 555-0100', 'admin'),
(2, 'Manager Sarah', 'manager@gourmetbistro.com', '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', '+1 555-0101', 'manager'),
(3, 'John Doe', 'john@example.com', '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', '+1 555-0102', 'customer'),
(4, 'Emily Watson', 'emily@example.com', '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', '+1 555-0103', 'customer'),
(5, 'Michael Chang', 'michael@example.com', '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', '+1 555-0104', 'customer');

-- 2. Insert Restaurant Details
INSERT INTO restaurants (restaurant_id, restaurant_name, address, phone, email, opening_time, closing_time, description, image) VALUES
(1, 'L\'Étoile Gourmet Bistro & Lounge', '742 Evergreen Terrace, Downtown Food District, NY 10001', '+1 (555) 839-2000', 'reservations@gourmetbistro.com', '11:00:00', '23:00:00', 'Award-winning fine dining experience fusing classic French techniques with modern artisanal flavors. Featuring outdoor terrace views, romantic indoor seating, and curated wine pairings.', 'bistro-main.jpg');

-- 3. Insert Tables
INSERT INTO tables (table_id, table_number, capacity, status, restaurant_id) VALUES
(1, 'T-01 (Window View)', 2, 'available', 1),
(2, 'T-02 (Romantic Booth)', 2, 'available', 1),
(3, 'T-03 (Terrace Balcony)', 4, 'available', 1),
(4, 'T-04 (Terrace Balcony)', 4, 'reserved', 1),
(5, 'T-05 (Family Dining)', 6, 'available', 1),
(6, 'T-06 (Family Dining)', 6, 'occupied', 1),
(7, 'T-07 (VIP Banquet)', 8, 'available', 1),
(8, 'T-08 (Chef\'s Table)', 4, 'available', 1);

-- 4. Insert Menu Items
INSERT INTO menu (menu_id, item_name, category, price, description, image, availability) VALUES
(1, 'Truffle Mushroom Risotto', 'Starters', 18.50, 'Arborio rice cooked with wild forest mushrooms, white truffle oil, and aged Parmesan.', 'risotto.jpg', TRUE),
(2, 'French Onion Soup Gratinée', 'Starters', 14.00, 'Rich caramelized onion broth topped with crusty baguette slice and melted Gruyère cheese.', 'soup.jpg', TRUE),
(3, 'Pan-Seared Wagyu Ribeye (10oz)', 'Main Course', 48.00, 'Prime Wagyu beef served with rosemary roasted fingerling potatoes and red wine jus reduction.', 'steak.jpg', TRUE),
(4, 'Grilled Chilean Sea Bass', 'Main Course', 42.00, 'Sustainably caught sea bass served on a bed of lemon-herb asparagus and saffron emulsion.', 'seabass.jpg', TRUE),
(5, 'Artisanal Wood-Fired Margherita', 'Main Course', 22.00, 'San Marzano tomato sauce, fresh buffalo mozzarella, fragrant basil leaves, and extra virgin olive oil.', 'pizza.jpg', TRUE),
(6, 'Valrhona Chocolate Molten Lava Cake', 'Desserts', 12.50, 'Warm chocolate cake with a molten center, paired with Madagascar vanilla bean ice cream.', 'lavacake.jpg', TRUE),
(7, 'Classic Crème Brûlée', 'Desserts', 11.00, 'Rich vanilla bean custard beneath a crisp layer of caramelized sugar.', 'cremebrulee.jpg', TRUE),
(8, 'Signature Espresso Martini', 'Beverages', 15.00, 'Freshly brewed single-origin espresso, premium vodka, and Kahlúa coffee liqueur.', 'espresso_martini.jpg', TRUE),
(9, 'Sparkling Hibiscus Mocktail', 'Beverages', 8.50, 'Infused hibiscus tea, fresh lime juice, agave nectar, and sparkling soda water.', 'mocktail.jpg', TRUE);

-- 5. Insert Sample Reservations
INSERT INTO reservations (reservation_id, customer_id, table_id, reservation_date, reservation_time, number_of_people, status, special_request) VALUES
(1, 3, 4, CURRENT_DATE(), '19:00:00', 4, 'confirmed', 'Celebrating 5th wedding anniversary. Quiet corner table requested.'),
(2, 4, 6, CURRENT_DATE(), '20:30:00', 6, 'completed', 'Birthday party celebration with custom dessert.'),
(3, 5, 1, DATE_ADD(CURRENT_DATE(), INTERVAL 1 DAY), '18:30:00', 2, 'pending', 'High chair needed if possible.');

-- 6. Insert Reviews
INSERT INTO reviews (review_id, customer_id, restaurant_id, rating, review) VALUES
(1, 3, 1, 5, 'Absolute culinary masterpiece! The Wagyu Steak and Espresso Martini were unforgettable. Service was 10/10!'),
(2, 4, 1, 5, 'Celebrated my birthday here. The table reservation experience was seamless and the staff went above and beyond.'),
(3, 5, 1, 4, 'Lovely atmosphere and beautiful terrace views. The Truffle Risotto was delicious.');

-- 7. Insert Sample Payments
INSERT INTO payments (payment_id, reservation_id, amount, payment_method, payment_status) VALUES
(1, 1, 150.00, 'credit_card', 'completed'),
(2, 2, 280.00, 'stripe', 'completed');
