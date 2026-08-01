const db = require('../config/db');

// Get shows with filters (movieId, cityId, showDate)
exports.getShows = async (req, res) => {
  try {
    const { movieId, cityId, showDate } = req.query;

    let sql = `
      SELECT s.*, m.Title as MovieTitle, m.Poster, m.Duration, 
             sc.ScreenName, t.TheatreID, t.TheatreName, t.Address, c.CityName
      FROM Shows s
      JOIN Movies m ON s.MovieID = m.MovieID
      JOIN Screens sc ON s.ScreenID = sc.ScreenID
      JOIN Theatres t ON sc.TheatreID = t.TheatreID
      JOIN Cities c ON t.CityID = c.CityID
    `;

    const whereClauses = [];
    const params = [];

    if (movieId) {
      whereClauses.push('s.MovieID = ?');
      params.push(movieId);
    }

    if (cityId) {
      whereClauses.push('t.CityID = ?');
      params.push(cityId);
    }

    if (showDate) {
      whereClauses.push('s.ShowDate = ?');
      params.push(showDate);
    }

    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }

    sql += ' ORDER BY t.TheatreName ASC, s.StartTime ASC';

    const [shows] = await db.query(sql, params);
    res.json(shows);
  } catch (err) {
    console.error('getShows error:', err);
    res.status(500).json({ message: 'Failed to fetch shows' });
  }
};

// Get single show details by ID
exports.getShowById = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `
      SELECT s.*, m.Title as MovieTitle, m.Poster, m.Duration, m.Rating, m.LanguageID,
             sc.ScreenName, t.TheatreName, t.Address, c.CityName
      FROM Shows s
      JOIN Movies m ON s.MovieID = m.MovieID
      JOIN Screens sc ON s.ScreenID = sc.ScreenID
      JOIN Theatres t ON sc.TheatreID = t.TheatreID
      JOIN Cities c ON t.CityID = c.CityID
      WHERE s.ShowID = ?
    `;
    const [shows] = await db.query(sql, [id]);
    if (!shows || shows.length === 0) {
      return res.status(404).json({ message: 'Show not found' });
    }
    res.json(shows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch show details' });
  }
};

// Add show (Admin)
exports.addShow = async (req, res) => {
  try {
    const { movieId, screenId, showDate, startTime, endTime, price } = req.body;
    if (!movieId || !screenId || !showDate || !startTime || !price) {
      return res.status(400).json({ message: 'All show fields are required' });
    }

    const sql = `
      INSERT INTO Shows (MovieID, ScreenID, ShowDate, StartTime, EndTime, Price)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [
      movieId, screenId, showDate, startTime, endTime || '', price
    ]);

    res.status(201).json({ message: 'Show scheduled successfully', showId: result.insertId });
  } catch (err) {
    console.error('addShow error:', err);
    res.status(500).json({ message: 'Failed to schedule show' });
  }
};

// Update show (Admin)
exports.updateShow = async (req, res) => {
  try {
    const { id } = req.params;
    const { movieId, screenId, showDate, startTime, endTime, price } = req.body;

    const sql = `
      UPDATE Shows
      SET MovieID = ?, ScreenID = ?, ShowDate = ?, StartTime = ?, EndTime = ?, Price = ?
      WHERE ShowID = ?
    `;
    await db.query(sql, [movieId, screenId, showDate, startTime, endTime, price, id]);
    res.json({ message: 'Show updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update show' });
  }
};

// Delete show (Admin)
exports.deleteShow = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM Shows WHERE ShowID = ?', [id]);
    res.json({ message: 'Show deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete show' });
  }
};
