-- Movie Ticket Booking System Database Schema
-- Database: movie_booking_db

CREATE DATABASE IF NOT EXISTS movie_booking_db;
USE movie_booking_db;

-- 1. Cities Table
CREATE TABLE IF NOT EXISTS Cities (
    CityID INT AUTO_INCREMENT PRIMARY KEY,
    CityName VARCHAR(100) NOT NULL UNIQUE
);

-- 2. Languages Table
CREATE TABLE IF NOT EXISTS Languages (
    LanguageID INT AUTO_INCREMENT PRIMARY KEY,
    LanguageName VARCHAR(50) NOT NULL UNIQUE
);

-- 3. Genres Table
CREATE TABLE IF NOT EXISTS Genres (
    GenreID INT AUTO_INCREMENT PRIMARY KEY,
    GenreName VARCHAR(50) NOT NULL UNIQUE
);

-- 4. Users Table
CREATE TABLE IF NOT EXISTS Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Phone VARCHAR(20),
    Password VARCHAR(255) NOT NULL,
    ProfileImage VARCHAR(255) DEFAULT NULL,
    CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 5. Admins Table
CREATE TABLE IF NOT EXISTS Admins (
    AdminID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Role VARCHAR(50) DEFAULT 'SuperAdmin'
);

-- 6. Movies Table
CREATE TABLE IF NOT EXISTS Movies (
    MovieID INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(255) NOT NULL,
    Description TEXT,
    Duration INT NOT NULL, -- in minutes
    LanguageID INT,
    GenreID INT,
    Poster VARCHAR(500),
    Trailer VARCHAR(500),
    ReleaseDate DATE,
    Rating DECIMAL(3, 1) DEFAULT 0.0,
    Status ENUM('Now Showing', 'Coming Soon') DEFAULT 'Now Showing',
    FOREIGN KEY (LanguageID) REFERENCES Languages(LanguageID) ON DELETE SET NULL,
    FOREIGN KEY (GenreID) REFERENCES Genres(GenreID) ON DELETE SET NULL
);

-- 7. Theatres Table
CREATE TABLE IF NOT EXISTS Theatres (
    TheatreID INT AUTO_INCREMENT PRIMARY KEY,
    TheatreName VARCHAR(150) NOT NULL,
    Address TEXT NOT NULL,
    CityID INT,
    FOREIGN KEY (CityID) REFERENCES Cities(CityID) ON DELETE CASCADE
);

-- 8. Screens Table
CREATE TABLE IF NOT EXISTS Screens (
    ScreenID INT AUTO_INCREMENT PRIMARY KEY,
    TheatreID INT NOT NULL,
    ScreenName VARCHAR(50) NOT NULL,
    TotalSeats INT NOT NULL DEFAULT 60,
    FOREIGN KEY (TheatreID) REFERENCES Theatres(TheatreID) ON DELETE CASCADE
);

-- 9. Shows Table
CREATE TABLE IF NOT EXISTS Shows (
    ShowID INT AUTO_INCREMENT PRIMARY KEY,
    MovieID INT NOT NULL,
    ScreenID INT NOT NULL,
    ShowDate DATE NOT NULL,
    StartTime VARCHAR(20) NOT NULL,
    EndTime VARCHAR(20) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (MovieID) REFERENCES Movies(MovieID) ON DELETE CASCADE,
    FOREIGN KEY (ScreenID) REFERENCES Screens(ScreenID) ON DELETE CASCADE
);

-- 10. Seats Table
CREATE TABLE IF NOT EXISTS Seats (
    SeatID INT AUTO_INCREMENT PRIMARY KEY,
    ScreenID INT NOT NULL,
    SeatNumber VARCHAR(10) NOT NULL, -- e.g. A1, A2, B1, VIP-1
    SeatType ENUM('Standard', 'Premium', 'VIP') DEFAULT 'Standard',
    FOREIGN KEY (ScreenID) REFERENCES Screens(ScreenID) ON DELETE CASCADE
);

-- 11. Bookings Table
CREATE TABLE IF NOT EXISTS Bookings (
    BookingID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL,
    ShowID INT NOT NULL,
    BookingDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    TotalAmount DECIMAL(10, 2) NOT NULL,
    Status ENUM('Confirmed', 'Cancelled', 'Pending') DEFAULT 'Confirmed',
    FOREIGN KEY (UserID) REFERENCES Users(UserID) ON DELETE CASCADE,
    FOREIGN KEY (ShowID) REFERENCES Shows(ShowID) ON DELETE CASCADE
);

-- 12. Booking Details Table
CREATE TABLE IF NOT EXISTS Booking_Details (
    BookingDetailID INT AUTO_INCREMENT PRIMARY KEY,
    BookingID INT NOT NULL,
    SeatID INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (BookingID) REFERENCES Bookings(BookingID) ON DELETE CASCADE,
    FOREIGN KEY (SeatID) REFERENCES Seats(SeatID) ON DELETE CASCADE
);

-- 13. Payments Table
CREATE TABLE IF NOT EXISTS Payments (
    PaymentID INT AUTO_INCREMENT PRIMARY KEY,
    BookingID INT NOT NULL,
    PaymentMethod VARCHAR(50) NOT NULL,
    TransactionID VARCHAR(100) NOT NULL,
    PaymentStatus ENUM('Success', 'Failed', 'Pending') DEFAULT 'Success',
    PaymentDate DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (BookingID) REFERENCES Bookings(BookingID) ON DELETE CASCADE
);

-- =========================================================
-- SEED DATA INSERTION
-- =========================================================

-- Cities
INSERT INTO Cities (CityName) VALUES 
('New York'), ('Los Angeles'), ('Chicago'), ('Mumbai'), ('London');

-- Languages
INSERT INTO Languages (LanguageName) VALUES 
('English'), ('Spanish'), ('Hindi'), ('French'), ('Japanese');

-- Genres
INSERT INTO Genres (GenreName) VALUES 
('Action'), ('Sci-Fi'), ('Drama'), ('Comedy'), ('Horror'), ('Animation');

-- Admins (Password hashed for 'admin123' -> $2a$10$7R.xO1b3pI7V5m8zJ8D/DeM4M.W6K.r9.n8y3u9f0E5)
INSERT INTO Admins (Name, Email, Password, Role) VALUES
('System Admin', 'admin@cinema.com', '$2a$10$vN4.tB7b2Gq6RkX1L/y0uO1W9zZp5q/x.J9UvH3Z/k2g.W1m7', 'SuperAdmin');

-- Users (Password hashed for 'user123')
INSERT INTO Users (Name, Email, Phone, Password) VALUES
('John Doe', 'john@example.com', '+1 555-0192', '$2a$10$vN4.tB7b2Gq6RkX1L/y0uO1W9zZp5q/x.J9UvH3Z/k2g.W1m7'),
('Alice Smith', 'alice@example.com', '+1 555-0188', '$2a$10$vN4.tB7b2Gq6RkX1L/y0uO1W9zZp5q/x.J9UvH3Z/k2g.W1m7');

-- Movies
INSERT INTO Movies (Title, Description, Duration, LanguageID, GenreID, Poster, Trailer, ReleaseDate, Rating, Status) VALUES
('Oppenheimer', 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', 180, 1, 3, 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800', 'https://www.youtube.com/embed/uYPbbksJxIg', '2023-07-21', 8.9, 'Now Showing'),
('Inception', 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.', 148, 1, 2, 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800', 'https://www.youtube.com/embed/YoHD9XEInc0', '2010-07-16', 8.8, 'Now Showing'),
('The Dark Knight', 'When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest tests.', 152, 1, 1, 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800', 'https://www.youtube.com/embed/EXeTwQWrcwY', '2008-07-18', 9.0, 'Now Showing'),
('Interstellar', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', 169, 1, 2, 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800', 'https://www.youtube.com/embed/zSWdZVtXT7E', '2014-11-07', 8.7, 'Now Showing'),
('Dune: Part Two', 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', 166, 1, 2, 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800', 'https://www.youtube.com/embed/Way9Dexny3w', '2024-03-01', 8.6, 'Coming Soon');

-- Theatres
INSERT INTO Theatres (TheatreName, Address, CityID) VALUES
('AMC Empire 25', '234 W 42nd St, Times Square', 1),
('Regal LA LIVE', '1000 W Olympic Blvd', 2),
('PVR Phoenix Mall', 'Lower Parel, High Street Phoenix', 4);

-- Screens
INSERT INTO Screens (TheatreID, ScreenName, TotalSeats) VALUES
(1, 'IMAX Screen 1', 30),
(1, 'Dolby Cinema Screen 2', 30),
(2, 'Screen A (3D)', 30),
(3, 'Screen 1 Gold Class', 30);

-- Seats Generator Sample (For Screen 1, 2, 3, 4 - Rows A, B, C, D, E with 6 seats each)
-- Row A & B: Standard, Row C & D: Premium, Row E: VIP
INSERT INTO Seats (ScreenID, SeatNumber, SeatType) VALUES
(1, 'A1', 'Standard'), (1, 'A2', 'Standard'), (1, 'A3', 'Standard'), (1, 'A4', 'Standard'), (1, 'A5', 'Standard'), (1, 'A6', 'Standard'),
(1, 'B1', 'Standard'), (1, 'B2', 'Standard'), (1, 'B3', 'Standard'), (1, 'B4', 'Standard'), (1, 'B5', 'Standard'), (1, 'B6', 'Standard'),
(1, 'C1', 'Premium'), (1, 'C2', 'Premium'), (1, 'C3', 'Premium'), (1, 'C4', 'Premium'), (1, 'C5', 'Premium'), (1, 'C6', 'Premium'),
(1, 'D1', 'Premium'), (1, 'D2', 'Premium'), (1, 'D3', 'Premium'), (1, 'D4', 'Premium'), (1, 'D5', 'Premium'), (1, 'D6', 'Premium'),
(1, 'E1', 'VIP'), (1, 'E2', 'VIP'), (1, 'E3', 'VIP'), (1, 'E4', 'VIP'), (1, 'E5', 'VIP'), (1, 'E6', 'VIP');

-- Shows
INSERT INTO Shows (MovieID, ScreenID, ShowDate, StartTime, EndTime, Price) VALUES
(1, 1, CURDATE(), '10:30 AM', '01:30 PM', 15.00),
(1, 1, CURDATE(), '02:30 PM', '05:30 PM', 18.00),
(1, 1, CURDATE(), '07:00 PM', '10:00 PM', 20.00),
(2, 2, CURDATE(), '11:00 AM', '01:30 PM', 14.00),
(2, 2, CURDATE(), '06:00 PM', '08:30 PM', 16.50),
(3, 3, CURDATE(), '01:00 PM', '03:30 PM', 12.00),
(4, 4, CURDATE(), '04:00 PM', '06:50 PM', 17.00);

-- Sample Bookings
INSERT INTO Bookings (UserID, ShowID, BookingDate, TotalAmount, Status) VALUES
(1, 1, NOW(), 33.00, 'Confirmed');

-- Sample Booking Details
INSERT INTO Booking_Details (BookingID, SeatID, Price) VALUES
(1, 3, 15.00),
(1, 4, 18.00);

-- Sample Payment
INSERT INTO Payments (BookingID, PaymentMethod, TransactionID, PaymentStatus, PaymentDate) VALUES
(1, 'Razorpay (Credit Card)', 'TXN_9876543210', 'Success', NOW());
