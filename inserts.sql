INSERT INTO Boat (name, description, capacity, dimensions, price, imageUrl, isActive, updatedAt)
VALUES
-- Normal
('Ocean Breeze', 'Luxury yacht with full amenities', 10, '12m x 4m', 250.50, 'https://example.com/boat1.jpg', 1, CURRENT_TIMESTAMP),

-- Missing description
('Silent Wave', NULL, 6, '8m x 2.5m', 120.00, NULL, 1, CURRENT_TIMESTAMP),

-- Very high capacity (edge)
('Mega Party Boat', 'For events and parties', 200, '40m x 10m', 9999.99, 'https://example.com/boat2.jpg', 1, CURRENT_TIMESTAMP),

-- Weird dimensions format
('Tiny Fisher', 'Old fishing boat', 2, 'unknown', 30.00, NULL, 1, CURRENT_TIMESTAMP),

-- Inactive boat
('Broken Boat', 'Not available for booking', 5, '10m x 3m', 80.00, NULL, 0, CURRENT_TIMESTAMP),

-- Price = 0 (edge case)
('Free Ride', 'Promotional boat', 4, '6m x 2m', 0.00, NULL, 1, CURRENT_TIMESTAMP);

INSERT INTO Booking (date, peopleCount, durationHours, status, totalPrice, boatId, clientId, updatedAt)
VALUES
-- Normal booking
('2026-05-10 10:00:00', 4, 2, 'CONFIRMED', 500.00, 1, 1, CURRENT_TIMESTAMP),

-- Over capacity (should be rejected by business logic)
('2026-05-11 12:00:00', 20, 2, 'NEW', 240.00, 2, 2, CURRENT_TIMESTAMP),

-- Booking inactive boat (logic bug test)
('2026-05-12 14:00:00', 3, 1, 'NEW', 80.00, 5, 1, CURRENT_TIMESTAMP),

-- Zero people (edge case)
('2026-05-13 09:00:00', 0, 2, 'NEW', 0.00, 1, 2, CURRENT_TIMESTAMP),

-- Negative duration (should NEVER happen)
('2026-05-14 15:00:00', 2, -3, 'NEW', 100.00, 1, 3, CURRENT_TIMESTAMP),

-- Wrong total price (test calculation mismatch)
('2026-05-15 16:00:00', 5, 2, 'CONFIRMED', 10.00, 1, 1, CURRENT_TIMESTAMP),

-- Past date booking
('2020-01-01 10:00:00', 2, 1, 'NEW', 50.00, 2, 2, CURRENT_TIMESTAMP),

-- Invalid status (should break enum validation if you add it)
('2026-05-16 18:00:00', 3, 2, 'SOMETHING_WEIRD', 200.00, 1, 4, CURRENT_TIMESTAMP);

INSERT INTO Client (fullName, phone, email, contactMethod, updatedAt)
VALUES
-- Normal
('Ahmed Benali', '+212600000001', 'ahmed@example.com', 'PHONE', CURRENT_TIMESTAMP),

-- Missing email (should be allowed)
('Sara El Amrani', '+212600000002', NULL, 'PHONE', CURRENT_TIMESTAMP),

-- Invalid email format (should break validation in API)
('Invalid Email User', '+212600000003', 'not-an-email', 'EMAIL', CURRENT_TIMESTAMP),

-- Weird phone format
('Youssef Test', '12345', 'youssef@test.com', 'PHONE', CURRENT_TIMESTAMP),

-- Long name (edge)
('Very Long Name User Testing Limits In Database Fields Maybe Breaking UI', '+212600000004', 'longname@test.com', 'EMAIL', CURRENT_TIMESTAMP),

-- Contact method inconsistency
('No Preference User', '+212600000005', 'nopref@test.com', 'UNKNOWN', CURRENT_TIMESTAMP);


