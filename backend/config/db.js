const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

// In-Memory Database Fallback Store (for immediate out-of-the-box usability when MySQL is offline)
const inMemoryStore = {
  users: [
    { user_id: 1, name: 'System Admin', email: 'admin@gourmetbistro.com', password: '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', phone: '+1 555-0100', role: 'admin', created_at: new Date() },
    { user_id: 2, name: 'Manager Sarah', email: 'manager@gourmetbistro.com', password: '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', phone: '+1 555-0101', role: 'manager', created_at: new Date() },
    { user_id: 3, name: 'John Doe', email: 'john@example.com', password: '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', phone: '+1 555-0102', role: 'customer', created_at: new Date() },
    { user_id: 4, name: 'Emily Watson', email: 'emily@example.com', password: '$2b$10$w09Z.8yWvWfOqJ0pZ8mEu.vH.6U4VnC5sF5hE7K7tY9aXbC.D1e2f', phone: '+1 555-0103', role: 'customer', created_at: new Date() }
  ],
  restaurants: [
    {
      restaurant_id: 1,
      restaurant_name: "L'Étoile Gourmet Bistro & Lounge",
      address: "742 Evergreen Terrace, Downtown Food District, NY 10001",
      phone: "+1 (555) 839-2000",
      email: "reservations@gourmetbistro.com",
      opening_time: "11:00:00",
      closing_time: "23:00:00",
      description: "Award-winning fine dining experience fusing classic French techniques with modern artisanal flavors. Featuring outdoor terrace views, romantic indoor seating, and curated wine pairings.",
      image: "bistro-main.jpg"
    }
  ],
  tables: [
    { table_id: 1, table_number: "T-01 (Window View)", capacity: 2, status: "available", restaurant_id: 1 },
    { table_id: 2, table_number: "T-02 (Romantic Booth)", capacity: 2, status: "available", restaurant_id: 1 },
    { table_id: 3, table_number: "T-03 (Terrace Balcony)", capacity: 4, status: "available", restaurant_id: 1 },
    { table_id: 4, table_number: "T-04 (Terrace Balcony)", capacity: 4, status: "reserved", restaurant_id: 1 },
    { table_id: 5, table_number: "T-05 (Family Dining)", capacity: 6, status: "available", restaurant_id: 1 },
    { table_id: 6, table_number: "T-06 (Family Dining)", capacity: 6, status: "occupied", restaurant_id: 1 },
    { table_id: 7, table_number: "T-07 (VIP Banquet)", capacity: 8, status: "available", restaurant_id: 1 },
    { table_id: 8, table_number: "T-08 (Chef's Table)", capacity: 4, status: "available", restaurant_id: 1 }
  ],
  menu: [
    { menu_id: 1, item_name: "Truffle Mushroom Risotto", category: "Starters", price: 18.50, description: "Arborio rice cooked with wild forest mushrooms, white truffle oil, and aged Parmesan.", image: "risotto.jpg", availability: 1 },
    { menu_id: 2, item_name: "French Onion Soup Gratinée", category: "Starters", price: 14.00, description: "Rich caramelized onion broth topped with crusty baguette slice and melted Gruyère cheese.", image: "soup.jpg", availability: 1 },
    { menu_id: 3, item_name: "Pan-Seared Wagyu Ribeye (10oz)", category: "Main Course", price: 48.00, description: "Prime Wagyu beef served with rosemary roasted fingerling potatoes and red wine jus reduction.", image: "steak.jpg", availability: 1 },
    { menu_id: 4, item_name: "Grilled Chilean Sea Bass", category: "Main Course", price: 42.00, description: "Sustainably caught sea bass served on a bed of lemon-herb asparagus and saffron emulsion.", image: "seabass.jpg", availability: 1 },
    { menu_id: 5, item_name: "Artisanal Wood-Fired Margherita", category: "Main Course", price: 22.00, description: "San Marzano tomato sauce, fresh buffalo mozzarella, fragrant basil leaves, and extra virgin olive oil.", image: "pizza.jpg", availability: 1 },
    { menu_id: 6, item_name: "Valrhona Chocolate Molten Lava Cake", category: "Desserts", price: 12.50, description: "Warm chocolate cake with a molten center, paired with Madagascar vanilla bean ice cream.", image: "lavacake.jpg", availability: 1 },
    { menu_id: 7, item_name: "Classic Crème Brûlée", category: "Desserts", price: 11.00, description: "Rich vanilla bean custard beneath a crisp layer of caramelized sugar.", image: "cremebrulee.jpg", availability: 1 },
    { menu_id: 8, item_name: "Signature Espresso Martini", category: "Beverages", price: 15.00, description: "Freshly brewed single-origin espresso, premium vodka, and Kahlúa coffee liqueur.", image: "espresso_martini.jpg", availability: 1 },
    { menu_id: 9, item_name: "Sparkling Hibiscus Mocktail", category: "Beverages", price: 8.50, description: "Infused hibiscus tea, fresh lime juice, agave nectar, and sparkling soda water.", image: "mocktail.jpg", availability: 1 }
  ],
  reservations: [
    { reservation_id: 1, customer_id: 3, customer_name: "John Doe", table_id: 4, table_number: "T-04 (Terrace Balcony)", reservation_date: new Date().toISOString().split('T')[0], reservation_time: "19:00", number_of_people: 4, status: "confirmed", special_request: "Celebrating 5th wedding anniversary.", created_at: new Date() },
    { reservation_id: 2, customer_id: 4, customer_name: "Emily Watson", table_id: 6, table_number: "T-06 (Family Dining)", reservation_date: new Date().toISOString().split('T')[0], reservation_time: "20:30", number_of_people: 6, status: "completed", special_request: "Birthday party celebration.", created_at: new Date() }
  ],
  reviews: [
    { review_id: 1, customer_id: 3, customer_name: "John Doe", rating: 5, review: "Absolute culinary masterpiece! The Wagyu Steak and Espresso Martini were unforgettable.", created_at: new Date() },
    { review_id: 2, customer_id: 4, rating: 5, customer_name: "Emily Watson", review: "Celebrated my birthday here. The table reservation experience was seamless.", created_at: new Date() }
  ],
  payments: [
    { payment_id: 1, reservation_id: 1, amount: 150.00, payment_method: "credit_card", payment_status: "completed", payment_date: new Date() }
  ]
};

let pool = null;
let isMySQLConnected = false;

// Attempt MySQL connection initialization
async function initDB() {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'restaurant_reservation',
      port: process.env.DB_PORT || 3306,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    const connection = await pool.getConnection();
    connection.release();
    isMySQLConnected = true;
    console.log('✅ Successfully connected to MySQL database: ' + (process.env.DB_NAME || 'restaurant_reservation'));
  } catch (err) {
    isMySQLConnected = false;
    console.warn('⚠️  MySQL connection failed or server not running. Active Fallback: Running on In-Memory Data Store.');
    console.warn('👉 To connect to your MySQL database, ensure MySQL server is running and database schema/seed scripts are executed.');
  }
}

initDB();

// Helper query function that executes SQL on MySQL if connected, or transparently uses fallback store
const query = async (sql, params = []) => {
  if (isMySQLConnected && pool) {
    try {
      const [rows] = await pool.query(sql, params);
      return rows;
    } catch (err) {
      console.error('MySQL Query Error:', err.message);
      throw err;
    }
  }

  // Pure In-Memory Fallback Logic
  const normalizedSql = sql.trim().toLowerCase();

  // 1. SELECT queries
  if (normalizedSql.startsWith('select')) {
    if (normalizedSql.includes('from users')) {
      if (params.length > 0 && typeof params[0] === 'string' && params[0].includes('@')) {
        return inMemoryStore.users.filter(u => u.email === params[0]);
      }
      if (params.length > 0 && typeof params[0] === 'number') {
        return inMemoryStore.users.filter(u => u.user_id === params[0]);
      }
      return inMemoryStore.users;
    }
    if (normalizedSql.includes('from restaurants')) {
      return inMemoryStore.restaurants;
    }
    if (normalizedSql.includes('from tables')) {
      if (params.length > 0 && normalizedSql.includes('table_id =')) {
        return inMemoryStore.tables.filter(t => t.table_id == params[0]);
      }
      return inMemoryStore.tables;
    }
    if (normalizedSql.includes('from menu')) {
      if (params.length > 0 && normalizedSql.includes('menu_id =')) {
        return inMemoryStore.menu.filter(m => m.menu_id == params[0]);
      }
      return inMemoryStore.menu;
    }
    if (normalizedSql.includes('from reservations')) {
      if (normalizedSql.includes('customer_id =')) {
        const custId = params[0];
        return inMemoryStore.reservations.filter(r => r.customer_id == custId);
      }
      return inMemoryStore.reservations.map(r => {
        const table = inMemoryStore.tables.find(t => t.table_id === r.table_id);
        const user = inMemoryStore.users.find(u => u.user_id === r.customer_id);
        return {
          ...r,
          table_number: table ? table.table_number : 'Table ' + r.table_id,
          customer_name: user ? user.name : 'Customer ' + r.customer_id,
          email: user ? user.email : '',
          phone: user ? user.phone : ''
        };
      });
    }
    if (normalizedSql.includes('from reviews')) {
      return inMemoryStore.reviews.map(rev => {
        const user = inMemoryStore.users.find(u => u.user_id === rev.customer_id);
        return { ...rev, customer_name: user ? user.name : 'Guest User' };
      });
    }
    if (normalizedSql.includes('from payments')) {
      return inMemoryStore.payments;
    }
  }

  // 2. INSERT queries
  if (normalizedSql.startsWith('insert into users')) {
    const newUser = {
      user_id: inMemoryStore.users.length + 1,
      name: params[0],
      email: params[1],
      password: params[2],
      phone: params[3] || '',
      role: params[4] || 'customer',
      created_at: new Date()
    };
    inMemoryStore.users.push(newUser);
    return { insertId: newUser.user_id, affectedRows: 1 };
  }

  if (normalizedSql.startsWith('insert into reservations')) {
    const newRes = {
      reservation_id: inMemoryStore.reservations.length + 1,
      customer_id: params[0],
      table_id: params[1],
      reservation_date: params[2],
      reservation_time: params[3],
      number_of_people: params[4],
      status: params[5] || 'pending',
      special_request: params[6] || '',
      created_at: new Date()
    };
    inMemoryStore.reservations.push(newRes);
    return { insertId: newRes.reservation_id, affectedRows: 1 };
  }

  if (normalizedSql.startsWith('insert into menu')) {
    const newItem = {
      menu_id: inMemoryStore.menu.length + 1,
      item_name: params[0],
      category: params[1],
      price: parseFloat(params[2]),
      description: params[3] || '',
      image: params[4] || 'default-food.jpg',
      availability: params[5] !== undefined ? params[5] : 1,
      created_at: new Date()
    };
    inMemoryStore.menu.push(newItem);
    return { insertId: newItem.menu_id, affectedRows: 1 };
  }

  if (normalizedSql.startsWith('insert into tables')) {
    const newTable = {
      table_id: inMemoryStore.tables.length + 1,
      table_number: params[0],
      capacity: parseInt(params[1]),
      status: params[2] || 'available',
      restaurant_id: 1,
      created_at: new Date()
    };
    inMemoryStore.tables.push(newTable);
    return { insertId: newTable.table_id, affectedRows: 1 };
  }

  if (normalizedSql.startsWith('insert into reviews')) {
    const newRev = {
      review_id: inMemoryStore.reviews.length + 1,
      customer_id: params[0],
      restaurant_id: 1,
      rating: params[1],
      review: params[2],
      created_at: new Date()
    };
    inMemoryStore.reviews.push(newRev);
    return { insertId: newRev.review_id, affectedRows: 1 };
  }

  // 3. UPDATE queries
  if (normalizedSql.startsWith('update reservations')) {
    const resId = params[params.length - 1];
    const item = inMemoryStore.reservations.find(r => r.reservation_id == resId);
    if (item && params[0]) {
      item.status = params[0];
    }
    return { affectedRows: 1 };
  }

  if (normalizedSql.startsWith('update tables')) {
    const tableId = params[params.length - 1];
    const table = inMemoryStore.tables.find(t => t.table_id == tableId);
    if (table) {
      if (params.length === 2) {
        table.status = params[0];
      } else if (params.length >= 3) {
        table.table_number = params[0];
        table.capacity = params[1];
        table.status = params[2];
      }
    }
    return { affectedRows: 1 };
  }

  if (normalizedSql.startsWith('update menu')) {
    const menuId = params[params.length - 1];
    const item = inMemoryStore.menu.find(m => m.menu_id == menuId);
    if (item) {
      item.item_name = params[0] || item.item_name;
      item.category = params[1] || item.category;
      item.price = params[2] !== undefined ? parseFloat(params[2]) : item.price;
      item.description = params[3] || item.description;
      if (params[4]) item.image = params[4];
      item.availability = params[5] !== undefined ? params[5] : item.availability;
    }
    return { affectedRows: 1 };
  }

  if (normalizedSql.startsWith('update restaurants')) {
    const rest = inMemoryStore.restaurants[0];
    if (rest) {
      rest.restaurant_name = params[0] || rest.restaurant_name;
      rest.address = params[1] || rest.address;
      rest.phone = params[2] || rest.phone;
      rest.email = params[3] || rest.email;
      rest.opening_time = params[4] || rest.opening_time;
      rest.closing_time = params[5] || rest.closing_time;
      rest.description = params[6] || rest.description;
    }
    return { affectedRows: 1 };
  }

  // 4. DELETE queries
  if (normalizedSql.startsWith('delete from tables')) {
    const tableId = params[0];
    inMemoryStore.tables = inMemoryStore.tables.filter(t => t.table_id != tableId);
    return { affectedRows: 1 };
  }

  if (normalizedSql.startsWith('delete from menu')) {
    const menuId = params[0];
    inMemoryStore.menu = inMemoryStore.menu.filter(m => m.menu_id != menuId);
    return { affectedRows: 1 };
  }

  if (normalizedSql.startsWith('delete from reservations')) {
    const resId = params[0];
    inMemoryStore.reservations = inMemoryStore.reservations.filter(r => r.reservation_id != resId);
    return { affectedRows: 1 };
  }

  if (normalizedSql.startsWith('delete from reviews')) {
    const revId = params[0];
    inMemoryStore.reviews = inMemoryStore.reviews.filter(r => r.review_id != revId);
    return { affectedRows: 1 };
  }

  return [];
};

module.exports = { query, inMemoryStore, isMySQLConnected: () => isMySQLConnected };
