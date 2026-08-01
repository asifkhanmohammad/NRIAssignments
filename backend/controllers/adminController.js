const db = require('../config/db');

// Admin Executive Dashboard Analytics
exports.getDashboardStats = async (req, res) => {
  try {
    const [usersCount] = await db.query('SELECT COUNT(*) as count FROM Users');
    const [moviesCount] = await db.query('SELECT COUNT(*) as count FROM Movies');
    const [theatresCount] = await db.query('SELECT COUNT(*) as count FROM Theatres');
    const [showsCount] = await db.query('SELECT COUNT(*) as count FROM Shows');
    const [bookingsCount] = await db.query("SELECT COUNT(*) as count FROM Bookings WHERE Status != 'Cancelled'");
    const [revenueSum] = await db.query("SELECT SUM(TotalAmount) as total FROM Bookings WHERE Status != 'Cancelled'");

    // Recent Bookings
    const [recentBookings] = await db.query(`
      SELECT b.BookingID, b.BookingDate, b.TotalAmount, b.Status,
             u.Name as UserName, u.Email as UserEmail, m.Title as MovieTitle
      FROM Bookings b
      JOIN Users u ON b.UserID = u.UserID
      JOIN Shows s ON b.ShowID = s.ShowID
      JOIN Movies m ON s.MovieID = m.MovieID
      ORDER BY b.BookingDate DESC
      LIMIT 6
    `);

    // Top Movies by Bookings
    const [topMovies] = await db.query(`
      SELECT m.Title, COUNT(b.BookingID) as TotalBookings, SUM(b.TotalAmount) as TotalRevenue
      FROM Bookings b
      JOIN Shows s ON b.ShowID = s.ShowID
      JOIN Movies m ON s.MovieID = m.MovieID
      WHERE b.Status != 'Cancelled'
      GROUP BY m.MovieID, m.Title
      ORDER BY TotalBookings DESC
      LIMIT 5
    `);

    res.json({
      stats: {
        totalUsers: usersCount[0].count,
        totalMovies: moviesCount[0].count,
        totalTheatres: theatresCount[0].count,
        totalShows: showsCount[0].count,
        totalBookings: bookingsCount[0].count,
        totalRevenue: parseFloat(revenueSum[0].total || 0).toFixed(2)
      },
      recentBookings,
      topMovies
    });
  } catch (err) {
    console.error('getDashboardStats error:', err);
    res.status(500).json({ message: 'Failed to load admin dashboard analytics' });
  }
};

// Manage Users List
exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await db.query(`
      SELECT UserID, Name, Email, Phone, ProfileImage, CreatedAt,
             (SELECT COUNT(*) FROM Bookings WHERE UserID = Users.UserID) as TotalBookings
      FROM Users
      ORDER BY CreatedAt DESC
    `);
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users list' });
  }
};

// Manage All Bookings List
exports.getAllBookings = async (req, res) => {
  try {
    const [bookings] = await db.query(`
      SELECT b.BookingID, b.BookingDate, b.TotalAmount, b.Status,
             u.Name as UserName, u.Email as UserEmail,
             m.Title as MovieTitle, t.TheatreName, sc.ScreenName, s.ShowDate, s.StartTime
      FROM Bookings b
      JOIN Users u ON b.UserID = u.UserID
      JOIN Shows s ON b.ShowID = s.ShowID
      JOIN Movies m ON s.MovieID = m.MovieID
      JOIN Screens sc ON s.ScreenID = sc.ScreenID
      JOIN Theatres t ON sc.TheatreID = t.TheatreID
      ORDER BY b.BookingDate DESC
    `);

    // Attach seats
    for (let b of bookings) {
      const [seats] = await db.query(`
        SELECT s.SeatNumber, s.SeatType
        FROM Booking_Details bd
        JOIN Seats s ON bd.SeatID = s.SeatID
        WHERE bd.BookingID = ?
      `, [b.BookingID]);
      b.seats = seats.map(s => s.SeatNumber).join(', ');
    }

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch admin bookings list' });
  }
};
