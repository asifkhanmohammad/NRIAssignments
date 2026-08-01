const db = require('../config/db');

// Get all movies with optional filters (city, language, genre, search, status)
exports.getMovies = async (req, res) => {
  try {
    const { city, language, genre, search, status } = req.query;

    let sql = `
      SELECT DISTINCT m.*, g.GenreName, l.LanguageName 
      FROM Movies m
      LEFT JOIN Genres g ON m.GenreID = g.GenreID
      LEFT JOIN Languages l ON m.LanguageID = l.LanguageID
    `;

    const whereClauses = [];
    const params = [];

    if (city) {
      sql += `
        JOIN Shows s ON m.MovieID = s.MovieID
        JOIN Screens sc ON s.ScreenID = sc.ScreenID
        JOIN Theatres t ON sc.TheatreID = t.TheatreID
      `;
      whereClauses.push('t.CityID = ?');
      params.push(city);
    }

    if (language) {
      whereClauses.push('m.LanguageID = ?');
      params.push(language);
    }

    if (genre) {
      whereClauses.push('m.GenreID = ?');
      params.push(genre);
    }

    if (status) {
      whereClauses.push('m.Status = ?');
      params.push(status);
    }

    if (search) {
      whereClauses.push('(m.Title LIKE ? OR m.Description LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }

    if (whereClauses.length > 0) {
      sql += ' WHERE ' + whereClauses.join(' AND ');
    }

    sql += ' ORDER BY m.ReleaseDate DESC';

    const [movies] = await db.query(sql, params);
    res.json(movies);
  } catch (err) {
    console.error('getMovies error:', err);
    res.status(500).json({ message: 'Failed to fetch movies' });
  }
};

// Get single movie details
exports.getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = `
      SELECT m.*, g.GenreName, l.LanguageName 
      FROM Movies m
      LEFT JOIN Genres g ON m.GenreID = g.GenreID
      LEFT JOIN Languages l ON m.LanguageID = l.LanguageID
      WHERE m.MovieID = ?
    `;
    const [movies] = await db.query(sql, [id]);
    if (!movies || movies.length === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movies[0]);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch movie details' });
  }
};

// Get filters metadata (cities, genres, languages)
exports.getFiltersMeta = async (req, res) => {
  try {
    const [cities] = await db.query('SELECT * FROM Cities ORDER BY CityName ASC');
    const [genres] = await db.query('SELECT * FROM Genres ORDER BY GenreName ASC');
    const [languages] = await db.query('SELECT * FROM Languages ORDER BY LanguageName ASC');
    res.json({ cities, genres, languages });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch filters metadata' });
  }
};

// Add movie (Admin)
exports.addMovie = async (req, res) => {
  try {
    const { title, description, duration, languageId, genreId, trailer, releaseDate, rating, status } = req.body;
    let poster = req.body.poster || '';
    if (req.file) {
      poster = `/uploads/${req.file.filename}`;
    }

    if (!title || !duration) {
      return res.status(400).json({ message: 'Title and duration are required' });
    }

    const sql = `
      INSERT INTO Movies (Title, Description, Duration, LanguageID, GenreID, Poster, Trailer, ReleaseDate, Rating, Status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      title,
      description || '',
      duration,
      languageId || null,
      genreId || null,
      poster,
      trailer || '',
      releaseDate || new Date().toISOString().split('T')[0],
      rating || 8.0,
      status || 'Now Showing'
    ];

    const [result] = await db.query(sql, params);
    res.status(201).json({ message: 'Movie added successfully', movieId: result.insertId });
  } catch (err) {
    console.error('addMovie error:', err);
    res.status(500).json({ message: 'Failed to add movie' });
  }
};

// Update movie (Admin)
exports.updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, duration, languageId, genreId, trailer, releaseDate, rating, status } = req.body;

    let poster = req.body.poster;
    if (req.file) {
      poster = `/uploads/${req.file.filename}`;
    }

    let sql = `
      UPDATE Movies 
      SET Title = ?, Description = ?, Duration = ?, LanguageID = ?, GenreID = ?, Trailer = ?, ReleaseDate = ?, Rating = ?, Status = ?
    `;
    let params = [
      title,
      description,
      duration,
      languageId || null,
      genreId || null,
      trailer,
      releaseDate,
      rating,
      status
    ];

    if (poster) {
      sql += `, Poster = ?`;
      params.push(poster);
    }

    sql += ` WHERE MovieID = ?`;
    params.push(id);

    await db.query(sql, params);
    res.json({ message: 'Movie updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update movie' });
  }
};

// Delete movie (Admin)
exports.deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM Movies WHERE MovieID = ?', [id]);
    res.json({ message: 'Movie deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete movie' });
  }
};
