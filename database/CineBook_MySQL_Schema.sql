-- ============================================================
-- CINEBOOK DATABASE SCHEMA (MySQL Version)
-- Group Project 2: Design Patterns Implementation
-- ============================================================
-- This database supports the CineBook Movie Booking System
-- with Factory Method and Observer design patterns.
-- ============================================================

-- Create Database
DROP DATABASE IF EXISTS CineBookDB;
CREATE DATABASE CineBookDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE CineBookDB;

-- ============================================================
-- TABLE 1: Users
-- Stores user account information
-- ============================================================
CREATE TABLE Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(100) NOT NULL UNIQUE,
    Email VARCHAR(255) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    FullName VARCHAR(255),
    PhoneNumber VARCHAR(20),
    Role VARCHAR(20) DEFAULT 'User' CHECK (Role IN ('User', 'Admin')),
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    LastLogin DATETIME,
    IsActive BOOLEAN DEFAULT TRUE
);

-- ============================================================
-- TABLE 2: Movies
-- Stores movie information
-- ============================================================
CREATE TABLE Movies (
    MovieID INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Duration INT, -- in minutes
    Format VARCHAR(50), -- 2D, 3D, IMAX
    Rating VARCHAR(10), -- PG, PG13, 18, etc.
    Genre VARCHAR(100),
    Description TEXT,
    PosterURL VARCHAR(500),
    ReleaseDate DATE,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- TABLE 3: Cinemas
-- Stores cinema location information
-- ============================================================
CREATE TABLE Cinemas (
    CinemaID INT AUTO_INCREMENT PRIMARY KEY,
    CinemaName VARCHAR(255) NOT NULL,
    Location VARCHAR(255) NOT NULL,
    City VARCHAR(100),
    State VARCHAR(100),
    PostalCode VARCHAR(10),
    PhoneNumber VARCHAR(20),
    IsActive BOOLEAN DEFAULT TRUE
);

-- ============================================================
-- TABLE 4: Halls
-- Stores cinema hall information
-- ============================================================
CREATE TABLE Halls (
    HallID INT AUTO_INCREMENT PRIMARY KEY,
    CinemaID INT NOT NULL,
    HallName VARCHAR(50) NOT NULL,
    HallType VARCHAR(50) DEFAULT 'Standard', -- Standard, Premium, IMAX, VIP
    TotalSeats INT NOT NULL,
    SeatingLayout TEXT, -- JSON format for seat configuration
    IsActive BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (CinemaID) REFERENCES Cinemas(CinemaID)
);

-- ============================================================
-- TABLE 5: Showtimes
-- Stores movie screening schedules
-- ============================================================
CREATE TABLE Showtimes (
    ShowtimeID INT AUTO_INCREMENT PRIMARY KEY,
    MovieID INT NOT NULL,
    HallID INT NOT NULL,
    ShowDate DATE NOT NULL,
    ShowTime TIME NOT NULL,
    AvailableSeats INT NOT NULL,
    BasePrice DECIMAL(10, 2) NOT NULL,
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (MovieID) REFERENCES Movies(MovieID),
    FOREIGN KEY (HallID) REFERENCES Halls(HallID)
);

-- ============================================================
-- TABLE 6: TicketTypes
-- Stores ticket type configurations (for Factory Method Pattern)
-- ============================================================
CREATE TABLE TicketTypes (
    TicketTypeID INT AUTO_INCREMENT PRIMARY KEY,
    TypeName VARCHAR(50) NOT NULL UNIQUE, -- Adult, Child, Senior, Student
    Description VARCHAR(255),
    PriceModifier DECIMAL(5, 2) DEFAULT 1.00, -- Multiplier for base price
    FixedPrice DECIMAL(10, 2), -- Fixed price (NULL = use basePrice * modifier)
    MinAge INT,
    MaxAge INT,
    RequiresVerification BOOLEAN DEFAULT FALSE, -- e.g., Student ID required
    IsActive BOOLEAN DEFAULT TRUE
);

-- ============================================================
-- TABLE 7: Bookings
-- Stores booking/reservation information
-- ============================================================
CREATE TABLE Bookings (
    BookingID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL,
    ShowtimeID INT NOT NULL,
    BookingDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    TotalSeats INT NOT NULL,
    TotalAmount DECIMAL(10, 2) NOT NULL,
    BookingStatus VARCHAR(50) DEFAULT 'Pending' CHECK (
        BookingStatus IN ('Pending', 'Confirmed', 'Cancelled', 'Expired')
    ),
    PaymentStatus VARCHAR(50) DEFAULT 'Pending' CHECK (
        PaymentStatus IN ('Pending', 'Completed', 'Failed', 'Refunded')
    ),
    SessionExpiresAt DATETIME, -- 15-minute timer
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    UpdatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES Users(UserID),
    FOREIGN KEY (ShowtimeID) REFERENCES Showtimes(ShowtimeID)
);

-- ============================================================
-- TABLE 8: Tickets
-- Stores individual ticket information (Factory Method Pattern)
-- ============================================================
CREATE TABLE Tickets (
    TicketID INT AUTO_INCREMENT PRIMARY KEY,
    BookingID INT NOT NULL,
    TicketTypeID INT NOT NULL,
    SeatNumber VARCHAR(10) NOT NULL, -- e.g., "A01", "B05"
    Price DECIMAL(10, 2) NOT NULL,
    TicketCode VARCHAR(50) UNIQUE, -- QR code reference
    Status VARCHAR(50) DEFAULT 'Active' CHECK (
        Status IN ('Active', 'Used', 'Cancelled', 'Refunded')
    ),
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (BookingID) REFERENCES Bookings(BookingID) ON DELETE CASCADE,
    FOREIGN KEY (TicketTypeID) REFERENCES TicketTypes(TicketTypeID)
);

-- ============================================================
-- TABLE 9: Seats
-- Stores seat allocation per showtime
-- ============================================================
CREATE TABLE Seats (
    SeatID INT AUTO_INCREMENT PRIMARY KEY,
    ShowtimeID INT NOT NULL,
    SeatNumber VARCHAR(10) NOT NULL,
    SeatType VARCHAR(50) DEFAULT 'Standard', -- Standard, OKU, VIP
    Status VARCHAR(50) DEFAULT 'Available' CHECK (
        Status IN ('Available', 'Selected', 'Locked', 'Booked')
    ),
    LockedBy INT, -- UserID who has temporary lock
    LockedAt DATETIME, -- When the seat was locked
    BookingID INT, -- Final booking reference
    FOREIGN KEY (ShowtimeID) REFERENCES Showtimes(ShowtimeID) ON DELETE CASCADE,
    FOREIGN KEY (LockedBy) REFERENCES Users(UserID) ON DELETE SET NULL,
    FOREIGN KEY (BookingID) REFERENCES Bookings(BookingID) ON DELETE SET NULL,
    CONSTRAINT UQ_Seat_Per_Showtime UNIQUE (ShowtimeID, SeatNumber)
);

-- ============================================================
-- TABLE 10: Payments
-- Stores payment transaction information
-- ============================================================
CREATE TABLE Payments (
    PaymentID INT AUTO_INCREMENT PRIMARY KEY,
    BookingID INT NOT NULL,
    TransactionID VARCHAR(100) UNIQUE,
    PaymentMethod VARCHAR(50), -- Credit Card, E-Wallet, Online Banking
    Amount DECIMAL(10, 2) NOT NULL,
    PaymentStatus VARCHAR(50) DEFAULT 'Pending' CHECK (
        PaymentStatus IN ('Pending', 'Processing', 'Completed', 'Failed', 'Refunded')
    ),
    PaymentDate DATETIME,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (BookingID) REFERENCES Bookings(BookingID) ON DELETE CASCADE
);

-- ============================================================
-- TABLE 11: Combos (Food & Beverage)
-- Stores combo meal options
-- ============================================================
CREATE TABLE Combos (
    ComboID INT AUTO_INCREMENT PRIMARY KEY,
    ComboName VARCHAR(255) NOT NULL,
    Description VARCHAR(500),
    Price DECIMAL(10, 2) NOT NULL,
    ImageURL VARCHAR(500),
    IsActive BOOLEAN DEFAULT TRUE,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- TABLE 12: BookingCombos
-- Maps combos to bookings (many-to-many)
-- ============================================================
CREATE TABLE BookingCombos (
    BookingComboID INT AUTO_INCREMENT PRIMARY KEY,
    BookingID INT NOT NULL,
    ComboID INT NOT NULL,
    Quantity INT DEFAULT 1,
    UnitPrice DECIMAL(10, 2) NOT NULL,
    TotalPrice DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (BookingID) REFERENCES Bookings(BookingID) ON DELETE CASCADE,
    FOREIGN KEY (ComboID) REFERENCES Combos(ComboID)
);

-- ============================================================
-- TABLE 13: AuditLog
-- Tracks state changes (for Observer Pattern demonstration)
-- ============================================================
CREATE TABLE AuditLog (
    LogID INT AUTO_INCREMENT PRIMARY KEY,
    EntityType VARCHAR(50), -- Booking, Seat, Payment
    EntityID INT,
    Action VARCHAR(100), -- SeatSelected, BookingConfirmed, PaymentProcessed
    OldValue TEXT,
    NewValue TEXT,
    ChangedBy INT,
    ChangedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ChangedBy) REFERENCES Users(UserID) ON DELETE SET NULL
);

-- ============================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================
CREATE INDEX IX_Bookings_UserID ON Bookings(UserID);
CREATE INDEX IX_Bookings_ShowtimeID ON Bookings(ShowtimeID);
CREATE INDEX IX_Bookings_Status ON Bookings(BookingStatus, PaymentStatus);
CREATE INDEX IX_Tickets_BookingID ON Tickets(BookingID);
CREATE INDEX IX_Seats_ShowtimeID ON Seats(ShowtimeID);
CREATE INDEX IX_Seats_Status ON Seats(Status);
CREATE INDEX IX_Showtimes_MovieDate ON Showtimes(MovieID, ShowDate);

SELECT 'CineBook MySQL Database Schema Created Successfully!' AS Message;
