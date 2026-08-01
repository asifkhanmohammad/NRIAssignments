const { query } = require('../config/db');

// @desc Get All Menu Items
// @route GET /api/menu
const getMenu = async (req, res) => {
  try {
    const { category, search, availability } = req.query;

    let sql = 'SELECT * FROM menu WHERE 1=1';
    const params = [];

    if (category && category !== 'All') {
      sql += ' AND category = ?';
      params.push(category);
    }

    if (availability !== undefined && availability !== '') {
      sql += ' AND availability = ?';
      params.push(availability === 'true' || availability === '1' ? 1 : 0);
    }

    if (search) {
      sql += ' AND (item_name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    sql += ' ORDER BY category ASC, item_name ASC';

    const menuItems = await query(sql, params);
    res.json({ success: true, count: menuItems.length, menu: menuItems });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch menu', error: error.message });
  }
};

// @desc Create Menu Item (Admin/Manager)
// @route POST /api/menu
const createMenuItem = async (req, res) => {
  try {
    const { item_name, category, price, description, availability } = req.body;
    const image = req.file ? req.file.filename : 'default-food.jpg';

    if (!item_name || !category || !price) {
      return res.status(400).json({ success: false, message: 'Item name, category, and price are required' });
    }

    const availVal = availability === 'false' || availability === '0' ? 0 : 1;

    const result = await query(
      `INSERT INTO menu (item_name, category, price, description, image, availability) VALUES (?, ?, ?, ?, ?, ?)`,
      [item_name, category, parseFloat(price), description || '', image, availVal]
    );

    res.status(201).json({
      success: true,
      message: 'Menu item created successfully',
      menu_item: {
        menu_id: result.insertId || Date.now(),
        item_name,
        category,
        price: parseFloat(price),
        description,
        image,
        availability: availVal
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create menu item', error: error.message });
  }
};

// @desc Update Menu Item (Admin/Manager)
// @route PUT /api/menu/:id
const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { item_name, category, price, description, availability } = req.body;
    
    let image;
    if (req.file) {
      image = req.file.filename;
    }

    const existing = await query('SELECT * FROM menu WHERE menu_id = ?', [id]);
    if (!existing || existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }

    const current = existing[0];
    const updatedImage = image || current.image;
    const availVal = availability !== undefined ? (availability === 'true' || availability === '1' || availability === true ? 1 : 0) : current.availability;

    await query(
      `UPDATE menu SET item_name = ?, category = ?, price = ?, description = ?, image = ?, availability = ? WHERE menu_id = ?`,
      [
        item_name || current.item_name,
        category || current.category,
        price !== undefined ? parseFloat(price) : current.price,
        description !== undefined ? description : current.description,
        updatedImage,
        availVal,
        id
      ]
    );

    res.json({ success: true, message: 'Menu item updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update menu item', error: error.message });
  }
};

// @desc Delete Menu Item (Admin/Manager)
// @route DELETE /api/menu/:id
const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM menu WHERE menu_id = ?', [id]);
    res.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete menu item', error: error.message });
  }
};

module.exports = {
  getMenu,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
};
