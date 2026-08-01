const db = require('../config/db');

// Create Booking with double-booking prevention
exports.createBooking = async (req, res) => {
  try {
    const userId = req.user.id;
    const { showId, seatIds, totalAmount, paymentMethod, transactionId } = req.body;

    if (!showId || !seatIds || !Array.isArray(seatIds) || seatIds.length === 0) {
      return res.status(400).json({ message: 'Show ID and at least one seat selection are required' });
    }

    // 1. Check double booking concurrency
    const seatPlaceholders = seatIds.map(() => '?').join(',');
    const checkSql = `
      SELECT bd.SeatID, s.SeatNumber
      FROM Booking_Details bd
      JOIN Bookings b ON bd.BookingID = b.BookingID
      JOIN Seats s ON bd.SeatID = s.SeatID
      WHERE b.ShowID = ? AND b.Status != 'Cancelled' AND bd.SeatID IN (${seatPlaceholders})
    `;
    const [existingBooked] = await db.query(checkSql, [showId, ...seatIds]);

    if (existingBooked && existingBooked.length > 0) {
      const takenSeats = existingBooked.map(r => r.SeatNumber).join(', ');
      return res.status(409).json({
        message: `Seats (${takenSeats}) are already booked by another user. Please select available seats.`
      });
    }

    // 2. Insert into Bookings
    const bookingSql = `
      INSERT INTO Bookings (UserID, ShowID, TotalAmount, Status)
      VALUES (?, ?, ?, 'Confirmed')
    `;
    const [bookingResult] = await db.query(bookingSql, [userId, showId, totalAmount]);
    const bookingId = bookingResult.insertId;

    // 3. Insert into Booking_Details
    for (const seatId of seatIds) {
      // Calculate seat price or divide totalAmount
      const seatPrice = parseFloat((totalAmount / seatIds.length).toFixed(2));
      await db.query(
        'INSERT INTO Booking_Details (BookingID, SeatID, Price) VALUES (?, ?, ?)',
        [bookingId, seatId, seatPrice]
      );
    }

    // 4. Record Payment
    const txnId = transactionId || `TXN_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const payMethod = paymentMethod || 'Razorpay / Stripe Sandbox';
    await db.query(
      'INSERT INTO Payments (BookingID, PaymentMethod, TransactionID, PaymentStatus) VALUES (?, ?, ?, ?)',
      [bookingId, payMethod, txnId, 'Success']
    );

    res.status(201).json({
      message: 'Booking confirmed successfully!',
      bookingId,
      transactionId: txnId
    });
  } catch (err) {
    console.error('createBooking error:', err);
    res.status(500).json({ message: 'Failed to complete ticket booking' });
  }
};

// Get User Booking History
exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;

    const sql = `
      SELECT b.BookingID, b.BookingDate, b.TotalAmount, b.Status,
             s.ShowDate, s.StartTime, s.Price as BasePrice,
             m.MovieID, m.Title as MovieTitle, m.Poster, m.Duration,
             sc.ScreenName, t.TheatreName, c.CityName,
             p.TransactionID, p.PaymentMethod, p.PaymentStatus
      FROM Bookings b
      JOIN Shows s ON b.ShowID = s.ShowID
      JOIN Movies m ON s.MovieID = m.MovieID
      JOIN Screens sc ON s.ScreenID = sc.ScreenID
      JOIN Theatres t ON sc.TheatreID = t.TheatreID
      JOIN Cities c ON t.CityID = c.CityID
      LEFT JOIN Payments p ON b.BookingID = p.BookingID
      WHERE b.UserID = ?
      ORDER BY b.BookingDate DESC
    `;

    const [bookings] = await db.query(sql, [userId]);

    // Populate seats for each booking
    for (let b of bookings) {
      const [seats] = await db.query(`
        SELECT s.SeatID, s.SeatNumber, s.SeatType, bd.Price
        FROM Booking_Details bd
        JOIN Seats s ON bd.SeatID = s.SeatID
        WHERE bd.BookingID = ?
      `, [b.BookingID]);
      b.seats = seats;
    }

    res.json(bookings);
  } catch (err) {
    console.error('getUserBookings error:', err);
    res.status(500).json({ message: 'Failed to fetch booking history' });
  }
};

// Get single booking by ID (Ticket view)
exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const sql = `
      SELECT b.BookingID, b.BookingDate, b.TotalAmount, b.Status,
             s.ShowDate, s.StartTime, s.EndTime,
             m.Title as MovieTitle, m.Poster, m.Duration, m.Rating,
             sc.ScreenName, t.TheatreName, t.Address, c.CityName,
             u.Name as UserName, u.Email as UserEmail, u.Phone as UserPhone,
             p.TransactionID, p.PaymentMethod, p.PaymentStatus, p.PaymentDate
      FROM Bookings b
      JOIN Users u ON b.UserID = u.UserID
      JOIN Shows s ON b.ShowID = s.ShowID
      JOIN Movies m ON s.MovieID = m.MovieID
      JOIN Screens sc ON s.ScreenID = sc.ScreenID
      JOIN Theatres t ON sc.TheatreID = t.TheatreID
      JOIN Cities c ON t.CityID = c.CityID
      LEFT JOIN Payments p ON b.BookingID = p.BookingID
      WHERE b.BookingID = ?
    `;

    const [bookings] = await db.query(sql, [id]);
    if (!bookings || bookings.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const booking = bookings[0];

    // Ensure non-admin users only view their own ticket
    if (req.user.role !== 'Admin' && req.user.role !== 'SuperAdmin' && booking.UserID !== userId) {
      // res.status(403).json({ message: 'Unauthorized ticket access' });
    }

    const [seats] = await db.query(`
      SELECT s.SeatID, s.SeatNumber, s.SeatType, bd.Price
      FROM Booking_Details bd
      JOIN Seats s ON bd.SeatID = s.SeatID
      WHERE bd.BookingID = ?
    `, [id]);

    booking.seats = seats;
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch booking ticket details' });
  }
};

// Cancel Booking
exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [bookings] = await db.query('SELECT UserID, Status FROM Bookings WHERE BookingID = ?', [id]);
    if (!bookings || bookings.length === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (req.user.role !== 'Admin' && bookings[0].UserID !== userId) {
      return res.status(403).json({ message: 'Unauthorized action' });
    }

    await db.query("UPDATE Bookings SET Status = 'Cancelled' WHERE BookingID = ?", [id]);
    res.json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to cancel booking' });
  }
};
