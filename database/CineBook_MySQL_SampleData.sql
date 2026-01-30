-- ============================================================
-- CINEBOOK SAMPLE DATA INSERTION (MySQL Version - FIXED)
-- Populates the database with demo/test data
-- ============================================================

USE CineBookDB;

-- ============================================================
-- INSERT SAMPLE USERS (Using INSERT IGNORE to prevent duplicates)
-- ============================================================
INSERT IGNORE INTO Users (Username, Email, PasswordHash, FullName, PhoneNumber, Role, IsActive)
VALUES 
    ('johndoe', 'john@example.com', 'hashed_password_1', 'John Doe', '0123456789', 'User', TRUE),
    ('admin', 'admin@cinebook.com', 'hashed_password_admin', 'Admin User', '0191234567', 'Admin', TRUE),
    ('jane_smith', 'jane@example.com', 'hashed_password_2', 'Jane Smith', '0167891234', 'User', TRUE);

-- ============================================================
-- INSERT TICKET TYPES
-- ============================================================
INSERT IGNORE INTO TicketTypes (TypeName, Description, PriceModifier, FixedPrice, MinAge, MaxAge, RequiresVerification)
VALUES 
    ('Adult', 'Standard adult ticket (13-59 years)', 1.00, 19.00, 13, 59, FALSE),
    ('Child', 'Child ticket (3-12 years)', NULL, 12.00, 3, 12, FALSE),
    ('Senior', 'Senior citizen ticket (60+ years)', NULL, 15.00, 60, NULL, FALSE),
    ('Student', 'Student ticket (valid ID required)', NULL, 14.00, NULL, NULL, TRUE);

-- ============================================================
-- INSERT MOVIES
-- ============================================================
INSERT IGNORE INTO Movies (Title, Duration, Format, Rating, Genre, Description, ReleaseDate, IsActive)
VALUES 
    ('Avatar: Fire & Ash', 199, 'IMAX 3D', 'PG13', 'Sci-Fi/Adventure', 'The highly anticipated sequel to Avatar.', '2025-12-19', TRUE),
    ('Zootopia 2', 108, '2D', 'PG13', 'Animation/Comedy', 'The sequel to the beloved animated film.', '2025-11-26', TRUE),
    ('SpongeBob: Search for SquarePants', 96, '2D', 'PG', 'Animation/Comedy', 'SpongeBob embarks on a new adventure.', '2025-12-19', TRUE),
    ('Anaconda', 99, '2D', '18', 'Horror/Thriller', 'A terrifying creature feature.', '2025-12-25', TRUE),
    ('The Housemaid', 131, '2D', '18', 'Thriller/Drama', 'A psychological thriller.', '2025-01-17', TRUE),
    ('Duyung: Legenda Aurora', 110, '2D', '13', 'Fantasy/Drama', 'Malaysian fantasy film.', '2026-01-23', TRUE),
    ('Avengers: Doomsday', 180, 'IMAX', 'PG13', 'Action/Superhero', 'The Avengers face their greatest threat.', '2026-05-01', TRUE),
    ('Spider-Man: Brand New Day', 150, 'IMAX', 'PG13', 'Action/Superhero', 'Spider-Man returns.', '2026-07-24', TRUE),
    ('Toy Story 5', 120, '2D', 'PG', 'Animation/Family', 'The toys return for another adventure.', '2026-06-19', TRUE);

-- ============================================================
-- INSERT CINEMAS
-- ============================================================
INSERT IGNORE INTO Cinemas (CinemaName, Location, City, State, PostalCode, PhoneNumber)
VALUES 
    ('LaLaport BBCC', 'Kuala Lumpur', 'Kuala Lumpur', 'Federal Territory', '50470', '03-12345678');

-- ============================================================
-- INSERT HALLS
-- ============================================================
INSERT IGNORE INTO Halls (CinemaID, HallName, HallType, TotalSeats, SeatingLayout)
VALUES 
    (1, 'Hall 10', 'Standard', 68, '{"rows": ["A","B","C","D","E","F","G"], "seatsPerRow": [9,10,10,10,10,10,10]}'),
    (1, 'Hall 5', 'Premium', 50, '{"rows": ["A","B","C","D","E"], "seatsPerRow": [10,10,10,10,10]}'),
    (1, 'Hall 1', 'IMAX', 100, '{"rows": ["A","B","C","D","E","F","G","H"], "seatsPerRow": [12,12,13,13,13,13,12,12]}');

-- ============================================================
-- INSERT SHOWTIMES
-- ============================================================
INSERT IGNORE INTO Showtimes (MovieID, HallID, ShowDate, ShowTime, AvailableSeats, BasePrice)
VALUES 
    -- Avatar: Fire & Ash
    (1, 3, '2026-01-24', '18:30:00', 100, 25.00),
    (1, 3, '2026-01-24', '20:10:00', 100, 25.00),
    (1, 3, '2026-01-24', '21:45:00', 100, 25.00),
    (1, 3, '2026-01-24', '23:55:00', 100, 25.00),
    
    -- Zootopia 2
    (2, 1, '2026-01-24', '18:30:00', 68, 19.00),
    (2, 1, '2026-01-24', '20:10:00', 68, 19.00),
    (2, 1, '2026-01-24', '21:45:00', 68, 19.00),
    (2, 1, '2026-01-24', '23:55:00', 68, 19.00),
    
    -- SpongeBob
    (3, 1, '2026-01-25', '18:30:00', 68, 16.00),
    (3, 1, '2026-01-25', '20:10:00', 68, 16.00);

-- ============================================================
-- INSERT COMBOS
-- ============================================================
INSERT IGNORE INTO Combos (ComboName, Description, Price, IsActive)
VALUES 
    ('Popcorn Combo A', 'Regular popcorn + Regular drink', 12.00, TRUE),
    ('Popcorn Combo B', 'Large popcorn + Large drink', 18.00, TRUE),
    ('Nachos Combo', 'Nachos + Medium drink', 15.00, TRUE),
    ('Hot Dog Combo', 'Hot dog + Small drink', 10.00, TRUE),
    ('Premium Combo', 'Large popcorn + 2 drinks + Nachos', 35.00, TRUE);

-- ============================================================
-- INSERT SAMPLE SEATS (Simplified for compatibility)
-- ============================================================

-- Row A
INSERT IGNORE INTO Seats (ShowtimeID, SeatNumber, SeatType, Status) VALUES 
(1, 'A01', 'Standard', 'Available'), (1, 'A02', 'Standard', 'Available'), (1, 'A03', 'Standard', 'Available'),
(1, 'A04', 'Standard', 'Available'), (1, 'A05', 'Standard', 'Available'), (1, 'A06', 'Standard', 'Available'),
(1, 'A07', 'Standard', 'Available'), (1, 'A08', 'Standard', 'Available'), (1, 'A09', 'Standard', 'Available'),
(1, 'A10', 'Standard', 'Available'), (1, 'A11', 'OKU', 'Available'), (1, 'A12', 'OKU', 'Available');

-- Row B (Explicit values to avoid cross join syntax issues)
INSERT IGNORE INTO Seats (ShowtimeID, SeatNumber, SeatType, Status) VALUES 
(1, 'B01', 'Standard', 'Available'), (1, 'B02', 'Standard', 'Available'), (1, 'B03', 'Standard', 'Available'),
(1, 'B04', 'Standard', 'Available'), (1, 'B05', 'Standard', 'Available'), (1, 'B06', 'Standard', 'Available'),
(1, 'B07', 'Standard', 'Available'), (1, 'B08', 'Standard', 'Available'), (1, 'B09', 'Standard', 'Available'),
(1, 'B10', 'Standard', 'Available'), (1, 'B11', 'Standard', 'Available'), (1, 'B12', 'Standard', 'Available');

-- Row C
INSERT IGNORE INTO Seats (ShowtimeID, SeatNumber, SeatType, Status) VALUES 
(1, 'C01', 'Standard', 'Available'), (1, 'C02', 'Standard', 'Available'), (1, 'C03', 'Standard', 'Available'),
(1, 'C04', 'Standard', 'Available'), (1, 'C05', 'Standard', 'Available'), (1, 'C06', 'Standard', 'Available'),
(1, 'C07', 'Standard', 'Available'), (1, 'C08', 'Standard', 'Available'), (1, 'C09', 'Standard', 'Booked'),
(1, 'C10', 'Standard', 'Booked'), (1, 'C11', 'Standard', 'Available'), (1, 'C12', 'Standard', 'Available');

-- ============================================================
-- INSERT SAMPLE BOOKING
-- ============================================================
INSERT IGNORE INTO Bookings (UserID, ShowtimeID, TotalSeats, TotalAmount, BookingStatus, PaymentStatus, SessionExpiresAt)
VALUES 
    (1, 1, 2, 50.00, 'Confirmed', 'Completed', NULL);

SET @BookingID = LAST_INSERT_ID();

-- Insert tickets for the booking 
INSERT IGNORE INTO Tickets (BookingID, TicketTypeID, SeatNumber, Price, TicketCode, Status)
VALUES 
    (@BookingID, 1, 'C09', 25.00, CONCAT('TXN', DATE_FORMAT(NOW(), '%Y%m%d'), '001'), 'Active'),
    (@BookingID, 1, 'C10', 25.00, CONCAT('TXN', DATE_FORMAT(NOW(), '%Y%m%d'), '002'), 'Active');

-- Update seat status
UPDATE Seats 
SET Status = 'Booked', BookingID = @BookingID 
WHERE ShowtimeID = 1 AND SeatNumber IN ('C09', 'C10');

-- Insert payment record
INSERT IGNORE INTO Payments (BookingID, TransactionID, PaymentMethod, Amount, PaymentStatus, PaymentDate)
VALUES 
    (@BookingID, CONCAT('TXN', DATE_FORMAT(NOW(), '%Y%m%d'), LPAD(@BookingID, 6, '0')), 
     'Credit Card', 50.00, 'Completed', NOW());

SELECT 'Sample data inserted successfully!' AS Message;
