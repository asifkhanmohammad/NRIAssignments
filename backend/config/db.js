const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

let dbPool = null;
let useMock = false;

// Attempt MySQL Connection
try {
  const mysql = require('mysql2/promise');
  dbPool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'movie_booking_db',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  dbPool.getConnection()
    .then(conn => {
      console.log(' Connected to MySQL database: movie_booking_db');
      conn.release();
    })
    .catch(err => {
      console.log(' MySQL server not accessible locally, activating Mock Database Store...');
      useMock = true;
    });
} catch (err) {
  useMock = true;
}

// In-memory data store fallback for standalone testability
const mockStore = {
  cities: [
    { CityID: 1, CityName: 'New York' },
    { CityID: 2, CityName: 'Los Angeles' },
    { CityID: 3, CityName: 'Chicago' },
    { CityID: 4, CityName: 'Mumbai' },
    { CityID: 5, CityName: 'London' }
  ],
  languages: [
    { LanguageID: 1, LanguageName: 'English' },
    { LanguageID: 2, LanguageName: 'Spanish' },
    { LanguageID: 3, LanguageName: 'Hindi' },
    { LanguageID: 4, LanguageName: 'French' }
  ],
  genres: [
    { GenreID: 1, GenreName: 'Action' },
    { GenreID: 2, GenreName: 'Sci-Fi' },
    { GenreID: 3, GenreName: 'Drama' },
    { GenreID: 4, GenreName: 'Comedy' },
    { GenreID: 5, GenreName: 'Horror' }
  ],
  users: [
    {
      UserID: 1,
      Name: 'John Doe',
      Email: 'john@example.com',
      Phone: '+1 555-0192',
      Password: bcrypt.hashSync('user123', 10),
      ProfileImage: null,
      CreatedAt: new Date().toISOString()
    }
  ],
  admins: [
    {
      AdminID: 1,
      Name: 'System Admin',
      Email: 'admin@cinema.com',
      Password: bcrypt.hashSync('admin123', 10),
      Role: 'SuperAdmin'
    }
  ],
  movies: [
    {
      MovieID: 1,
      Title: 'Oppenheimer',
      Description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
      Duration: 180,
      LanguageID: 1,
      GenreID: 3,
      GenreName: 'Drama',
      LanguageName: 'English',
      Poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800',
      Trailer: 'https://www.youtube.com/embed/uYPbbksJxIg',
      ReleaseDate: '2023-07-21',
      Rating: 8.9,
      Status: 'Now Showing'
    },
    {
      MovieID: 2,
      Title: 'Inception',
      Description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.',
      Duration: 148,
      LanguageID: 1,
      GenreID: 2,
      GenreName: 'Sci-Fi',
      LanguageName: 'English',
      Poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800',
      Trailer: 'https://www.youtube.com/embed/YoHD9XEInc0',
      ReleaseDate: '2010-07-16',
      Rating: 8.8,
      Status: 'Now Showing'
    },
    {
      MovieID: 3,
      Title: 'The Dark Knight',
      Description: 'When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest tests.',
      Duration: 152,
      LanguageID: 1,
      GenreID: 1,
      GenreName: 'Action',
      LanguageName: 'English',
      Poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800',
      Trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY',
      ReleaseDate: '2008-07-18',
      Rating: 9.0,
      Status: 'Now Showing'
    },
    {
      MovieID: 4,
      Title: 'Interstellar',
      Description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival.',
      Duration: 169,
      LanguageID: 1,
      GenreID: 2,
      GenreName: 'Sci-Fi',
      LanguageName: 'English',
      Poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800',
      Trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E',
      ReleaseDate: '2014-11-07',
      Rating: 8.7,
      Status: 'Now Showing'
    },
    {
      MovieID: 5,
      Title: 'Dune: Part Two',
      Description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators.',
      Duration: 166,
      LanguageID: 1,
      GenreID: 2,
      GenreName: 'Sci-Fi',
      LanguageName: 'English',
      Poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800',
      Trailer: 'https://www.youtube.com/embed/Way9Dexny3w',
      ReleaseDate: '2024-03-01',
      Rating: 8.6,
      Status: 'Coming Soon'
    }
  ],
  theatres: [
    { TheatreID: 1, TheatreName: 'AMC Empire 25', Address: '234 W 42nd St, Times Square', CityID: 1, CityName: 'New York' },
    { TheatreID: 2, TheatreName: 'Regal LA LIVE', Address: '1000 W Olympic Blvd', CityID: 2, CityName: 'Los Angeles' },
    { TheatreID: 3, TheatreName: 'PVR Phoenix Mall', Address: 'Lower Parel, High Street Phoenix', CityID: 4, CityName: 'Mumbai' }
  ],
  screens: [
    { ScreenID: 1, TheatreID: 1, ScreenName: 'IMAX Screen 1', TotalSeats: 30 },
    { ScreenID: 2, TheatreID: 1, ScreenName: 'Dolby Screen 2', TotalSeats: 30 },
    { ScreenID: 3, TheatreID: 2, ScreenName: 'Screen A (3D)', TotalSeats: 30 },
    { ScreenID: 4, TheatreID: 3, ScreenName: 'Screen 1 Gold', TotalSeats: 30 }
  ],
  shows: [
    { ShowID: 1, MovieID: 1, ScreenID: 1, ShowDate: new Date().toISOString().split('T')[0], StartTime: '10:30 AM', EndTime: '01:30 PM', Price: 15.00, MovieTitle: 'Oppenheimer', Poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800', Duration: 180, ScreenName: 'IMAX Screen 1', TheatreID: 1, TheatreName: 'AMC Empire 25', Address: '234 W 42nd St', CityName: 'New York' },
    { ShowID: 2, MovieID: 1, ScreenID: 1, ShowDate: new Date().toISOString().split('T')[0], StartTime: '02:30 PM', EndTime: '05:30 PM', Price: 18.00, MovieTitle: 'Oppenheimer', Poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800', Duration: 180, ScreenName: 'IMAX Screen 1', TheatreID: 1, TheatreName: 'AMC Empire 25', Address: '234 W 42nd St', CityName: 'New York' },
    { ShowID: 3, MovieID: 2, ScreenID: 2, ShowDate: new Date().toISOString().split('T')[0], StartTime: '11:00 AM', EndTime: '01:30 PM', Price: 14.00, MovieTitle: 'Inception', Poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800', Duration: 148, ScreenName: 'Dolby Screen 2', TheatreID: 1, TheatreName: 'AMC Empire 25', Address: '234 W 42nd St', CityName: 'New York' }
  ],
  seats: (() => {
    const list = [];
    let id = 1;
    const rows = ['A', 'B', 'C', 'D', 'E'];
    for (let s = 1; s <= 4; s++) {
      rows.forEach(r => {
        for (let num = 1; num <= 6; num++) {
          const type = (r === 'E') ? 'VIP' : (r === 'C' || r === 'D' ? 'Premium' : 'Standard');
          list.push({ SeatID: id++, ScreenID: s, SeatNumber: `${r}${num}`, SeatType: type });
        }
      });
    }
    return list;
  })(),
  bookings: [
    { BookingID: 1, UserID: 1, ShowID: 1, BookingDate: new Date().toISOString(), TotalAmount: 33.00, Status: 'Confirmed' }
  ],
  bookingDetails: [
    { BookingDetailID: 1, BookingID: 1, SeatID: 3, Price: 15.00 },
    { BookingDetailID: 2, BookingID: 1, SeatID: 4, Price: 18.00 }
  ],
  payments: [
    { PaymentID: 1, BookingID: 1, PaymentMethod: 'Razorpay (Card)', TransactionID: 'TXN_9876543210', PaymentStatus: 'Success', PaymentDate: new Date().toISOString() }
  ]
};

async function query(sql, params = []) {
  if (!useMock && dbPool) {
    try {
      const [results] = await dbPool.execute(sql, params);
      return [results];
    } catch (err) {
      console.warn('MySQL Execution fallback to Mock Store:', err.message);
      useMock = true;
    }
  }

  // Handle queries via mock store
  const upper = sql.trim().toUpperCase();

  if (upper.startsWith('SELECT')) {
    if (sql.includes('FROM Users') && sql.includes('WHERE Email = ?')) {
      const found = mockStore.users.filter(u => u.Email === params[0]);
      return [found];
    }
    if (sql.includes('FROM Users') && sql.includes('WHERE UserID = ?')) {
      const found = mockStore.users.filter(u => u.UserID == params[0]);
      return [found];
    }
    if (sql.includes('FROM Admins') && sql.includes('WHERE Email = ?')) {
      const found = mockStore.admins.filter(a => a.Email === params[0]);
      return [found];
    }
    if (sql.includes('FROM Cities')) {
      return [mockStore.cities];
    }
    if (sql.includes('FROM Genres')) {
      return [mockStore.genres];
    }
    if (sql.includes('FROM Languages')) {
      return [mockStore.languages];
    }
    if (sql.includes('FROM Movies') && sql.includes('WHERE m.MovieID = ?')) {
      const found = mockStore.movies.filter(m => m.MovieID == params[0]);
      return [found];
    }
    if (sql.includes('FROM Movies')) {
      return [mockStore.movies];
    }
    if (sql.includes('FROM Theatres')) {
      return [mockStore.theatres];
    }
    if (sql.includes('FROM Screens') && sql.includes('WHERE TheatreID = ?')) {
      const found = mockStore.screens.filter(sc => sc.TheatreID == params[0]);
      return [found];
    }
    if (sql.includes('FROM Shows') && sql.includes('WHERE s.ShowID = ?')) {
      const found = mockStore.shows.filter(s => s.ShowID == params[0]);
      return [found];
    }
    if (sql.includes('FROM Shows')) {
      return [mockStore.shows];
    }
    if (sql.includes('FROM Seats') && sql.includes('WHERE ScreenID = ?')) {
      const found = mockStore.seats.filter(s => s.ScreenID == params[0]);
      return [found];
    }
    if (sql.includes('FROM Booking_Details') && sql.includes('b.ShowID = ?')) {
      const booked = mockStore.bookingDetails.filter(bd => {
        const b = mockStore.bookings.find(bk => bk.BookingID === bd.BookingID);
        return b && b.ShowID == params[0] && b.Status !== 'Cancelled';
      });
      return [booked];
    }
    if (sql.includes('FROM Bookings') && sql.includes('WHERE b.UserID = ?')) {
      const userBookings = mockStore.bookings.filter(b => b.UserID == params[0]).map(b => {
        const show = mockStore.shows.find(s => s.ShowID === b.ShowID) || {};
        const pay = mockStore.payments.find(p => p.BookingID === b.BookingID) || {};
        return {
          ...b,
          ShowDate: show.ShowDate || '2026-07-31',
          StartTime: show.StartTime || '10:00 AM',
          MovieTitle: show.MovieTitle || 'Movie Title',
          Poster: show.Poster || '',
          TheatreName: show.TheatreName || 'Cinema',
          CityName: show.CityName || 'City',
          ScreenName: show.ScreenName || 'Screen 1',
          TransactionID: pay.TransactionID || 'TXN_9876'
        };
      });
      return [userBookings];
    }
    if (sql.includes('FROM Booking_Details') && sql.includes('WHERE bd.BookingID = ?')) {
      const details = mockStore.bookingDetails.filter(bd => bd.BookingID == params[0]).map(bd => {
        const seat = mockStore.seats.find(s => s.SeatID === bd.SeatID) || { SeatNumber: 'A1', SeatType: 'Standard' };
        return { ...bd, ...seat };
      });
      return [details];
    }
    if (sql.includes('FROM Users')) {
      return [mockStore.users.map(u => ({ ...u, TotalBookings: 1 }))];
    }

    // Default SELECT fallback
    return [[]];
  }

  if (upper.startsWith('INSERT INTO USERS')) {
    const newId = mockStore.users.length + 1;
    mockStore.users.push({
      UserID: newId,
      Name: params[0],
      Email: params[1],
      Phone: params[2],
      Password: params[3],
      CreatedAt: new Date().toISOString()
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('INSERT INTO MOVIES')) {
    const newId = mockStore.movies.length + 1;
    mockStore.movies.push({
      MovieID: newId,
      Title: params[0],
      Description: params[1],
      Duration: params[2],
      LanguageID: params[3],
      GenreID: params[4],
      Poster: params[5],
      Trailer: params[6],
      ReleaseDate: params[7],
      Rating: params[8],
      Status: params[9]
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('INSERT INTO BOOKINGS')) {
    const newId = mockStore.bookings.length + 1;
    mockStore.bookings.push({
      BookingID: newId,
      UserID: params[0],
      ShowID: params[1],
      TotalAmount: params[2],
      Status: params[3] || 'Confirmed',
      BookingDate: new Date().toISOString()
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('INSERT INTO BOOKING_DETAILS')) {
    const newId = mockStore.bookingDetails.length + 1;
    mockStore.bookingDetails.push({
      BookingDetailID: newId,
      BookingID: params[0],
      SeatID: params[1],
      Price: params[2]
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('INSERT INTO PAYMENTS')) {
    const newId = mockStore.payments.length + 1;
    mockStore.payments.push({
      PaymentID: newId,
      BookingID: params[0],
      PaymentMethod: params[1],
      TransactionID: params[2],
      PaymentStatus: params[3],
      PaymentDate: new Date().toISOString()
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('INSERT INTO THEATRES')) {
    const newId = mockStore.theatres.length + 1;
    mockStore.theatres.push({
      TheatreID: newId,
      TheatreName: params[0],
      Address: params[1],
      CityID: params[2],
      CityName: 'New York'
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('INSERT INTO SCREENS')) {
    const newId = mockStore.screens.length + 1;
    mockStore.screens.push({
      ScreenID: newId,
      TheatreID: params[0],
      ScreenName: params[1],
      TotalSeats: params[2]
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('INSERT INTO SHOWS')) {
    const newId = mockStore.shows.length + 1;
    const movie = mockStore.movies.find(m => m.MovieID == params[0]) || {};
    const screen = mockStore.screens.find(s => s.ScreenID == params[1]) || {};
    mockStore.shows.push({
      ShowID: newId,
      MovieID: params[0],
      ScreenID: params[1],
      ShowDate: params[2],
      StartTime: params[3],
      EndTime: params[4],
      Price: params[5],
      MovieTitle: movie.Title || 'Movie Title',
      ScreenName: screen.ScreenName || 'Screen 1',
      TheatreName: 'AMC Empire 25',
      CityName: 'New York'
    });
    return [{ insertId: newId, affectedRows: 1 }];
  }

  if (upper.startsWith('UPDATE') || upper.startsWith('DELETE')) {
    return [{ insertId: 0, affectedRows: 1 }];
  }

  return [{ insertId: 1, affectedRows: 1 }];
}

module.exports = {
  query
};
