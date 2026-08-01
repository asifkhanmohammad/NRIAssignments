const db = require('../config/db');

// Get seat layout and seat booking status for a specific show
exports.getSeatsByShow = async (req, res) => {
  try {
    const { showId } = req.params;

    // 1. Fetch screen ID for this show
    const [shows] = await db.query('SELECT ScreenID, Price FROM Shows WHERE ShowID = ?', [showId]);
    if (!shows || shows.length === 0) {
      return res.status(404).json({ message: 'Show not found' });
    }
    const screenId = shows[0].ScreenID;
    const basePrice = parseFloat(shows[0].Price);

    // 2. Fetch all seats for the screen
    const [allSeats] = await db.query(
      'SELECT * FROM Seats WHERE ScreenID = ? ORDER BY SeatNumber ASC',
      [screenId]
    );

    // 3. Fetch already booked seats for this show (where booking status is Confirmed or Pending)
    const [bookedRows] = await db.query(`
      SELECT bd.SeatID 
      FROM Booking_Details bd
      JOIN Bookings b ON bd.BookingID = b.BookingID
      WHERE b.ShowID = ? AND b.Status != 'Cancelled'
    `, [showId]);

    const bookedSeatIds = new Set(bookedRows.map(row => row.SeatID));

    // 4. Map seats with dynamic pricing based on SeatType & availability status
    const seatsWithStatus = allSeats.map(seat => {
      let multiplier = 1.0;
      if (seat.SeatType === 'Premium') multiplier = 1.25;
      if (seat.SeatType === 'VIP') multiplier = 1.6;

      const price = parseFloat((basePrice * multiplier).toFixed(2));
      const isBooked = bookedSeatIds.has(seat.SeatID);

      return {
        SeatID: seat.SeatID,
        ScreenID: seat.ScreenID,
        SeatNumber: seat.SeatNumber,
        SeatType: seat.SeatType,
        Price: price,
        isBooked: isBooked,
        status: isBooked ? 'Booked' : 'Available'
      };
    });

    res.json(seatsWithStatus);
  } catch (err) {
    console.error('getSeatsByShow error:', err);
    res.status(500).json({ message: 'Failed to fetch seats layout' });
  }
};
