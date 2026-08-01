const db = require('../config/db');

// Get all theatres
exports.getTheatres = async (req, res) => {
  try {
    const { cityId } = req.query;
    let sql = `
      SELECT t.*, c.CityName 
      FROM Theatres t
      LEFT JOIN Cities c ON t.CityID = c.CityID
    `;
    const params = [];

    if (cityId) {
      sql += ' WHERE t.CityID = ?';
      params.push(cityId);
    }
    sql += ' ORDER BY t.TheatreName ASC';

    const [theatres] = await db.query(sql, params);
    res.json(theatres);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch theatres' });
  }
};

// Add theatre
exports.addTheatre = async (req, res) => {
  try {
    const { theatreName, address, cityId } = req.body;
    if (!theatreName || !address || !cityId) {
      return res.status(400).json({ message: 'Theatre name, address and city are required' });
    }

    const [result] = await db.query(
      'INSERT INTO Theatres (TheatreName, Address, CityID) VALUES (?, ?, ?)',
      [theatreName, address, cityId]
    );

    res.status(201).json({ message: 'Theatre added successfully', theatreId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add theatre' });
  }
};

// Update theatre
exports.updateTheatre = async (req, res) => {
  try {
    const { id } = req.params;
    const { theatreName, address, cityId } = req.body;

    await db.query(
      'UPDATE Theatres SET TheatreName = ?, Address = ?, CityID = ? WHERE TheatreID = ?',
      [theatreName, address, cityId, id]
    );
    res.json({ message: 'Theatre updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update theatre' });
  }
};

// Delete theatre
exports.deleteTheatre = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM Theatres WHERE TheatreID = ?', [id]);
    res.json({ message: 'Theatre deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete theatre' });
  }
};

// Get screens for a theatre
exports.getScreensByTheatre = async (req, res) => {
  try {
    const { theatreId } = req.params;
    const [screens] = await db.query('SELECT * FROM Screens WHERE TheatreID = ?', [theatreId]);
    res.json(screens);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch screens' });
  }
};

// Add screen to theatre (and auto-generate seats)
exports.addScreen = async (req, res) => {
  try {
    const { theatreId, screenName, totalSeats } = req.body;
    if (!theatreId || !screenName) {
      return res.status(400).json({ message: 'Theatre ID and Screen Name are required' });
    }

    const seatsCount = parseInt(totalSeats) || 30;
    const [result] = await db.query(
      'INSERT INTO Screens (TheatreID, ScreenName, TotalSeats) VALUES (?, ?, ?)',
      [theatreId, screenName, seatsCount]
    );

    const screenId = result.insertId;

    // Auto generate grid of seats (e.g. Rows A-E, 6 seats per row)
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const seatsPerRow = Math.ceil(seatsCount / rows.length);

    for (let rIdx = 0; rIdx < rows.length; rIdx++) {
      const rowName = rows[rIdx];
      let type = 'Standard';
      if (rowName === 'C' || rowName === 'D') type = 'Premium';
      if (rowName === 'E') type = 'VIP';

      for (let sNum = 1; sNum <= seatsPerRow; sNum++) {
        const seatNumber = `${rowName}${sNum}`;
        await db.query(
          'INSERT INTO Seats (ScreenID, SeatNumber, SeatType) VALUES (?, ?, ?)',
          [screenId, seatNumber, type]
        );
      }
    }

    res.status(201).json({ message: 'Screen and seats layout generated successfully', screenId });
  } catch (err) {
    console.error('addScreen error:', err);
    res.status(500).json({ message: 'Failed to add screen' });
  }
};
