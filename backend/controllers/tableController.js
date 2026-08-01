const { query } = require('../config/db');

// @desc Get All Tables (with optional filters: capacity, status)
// @route GET /api/tables
const getTables = async (req, res) => {
  try {
    const { status, capacity } = req.query;
    let sql = 'SELECT * FROM tables WHERE restaurant_id = 1';
    const params = [];

    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    if (capacity) {
      sql += ' AND capacity >= ?';
      params.push(parseInt(capacity));
    }

    sql += ' ORDER BY capacity ASC, table_number ASC';
    const tables = await query(sql, params);

    res.json({ success: true, count: tables.length, tables });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch tables', error: error.message });
  }
};

// @desc Create Table (Admin/Manager)
// @route POST /api/tables
const createTable = async (req, res) => {
  try {
    const { table_number, capacity, status } = req.body;

    if (!table_number || !capacity) {
      return res.status(400).json({ success: false, message: 'Table number and capacity are required' });
    }

    const tableStatus = status || 'available';
    const result = await query(
      'INSERT INTO tables (table_number, capacity, status, restaurant_id) VALUES (?, ?, ?, 1)',
      [table_number, capacity, tableStatus]
    );

    res.status(201).json({
      success: true,
      message: 'Table added successfully',
      table: {
        table_id: result.insertId || Date.now(),
        table_number,
        capacity,
        status: tableStatus
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to add table', error: error.message });
  }
};

// @desc Update Table Details / Status (Admin/Manager)
// @route PUT /api/tables/:id
const updateTable = async (req, res) => {
  try {
    const { id } = req.params;
    const { table_number, capacity, status } = req.body;

    if (table_number && capacity) {
      await query(
        'UPDATE tables SET table_number = ?, capacity = ?, status = ? WHERE table_id = ?',
        [table_number, capacity, status || 'available', id]
      );
    } else if (status) {
      await query('UPDATE tables SET status = ? WHERE table_id = ?', [status, id]);
    }

    res.json({ success: true, message: 'Table updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update table', error: error.message });
  }
};

// @desc Delete Table (Admin/Manager)
// @route DELETE /api/tables/:id
const deleteTable = async (req, res) => {
  try {
    const { id } = req.params;
    await query('DELETE FROM tables WHERE table_id = ?', [id]);
    res.json({ success: true, message: 'Table deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete table', error: error.message });
  }
};

module.exports = {
  getTables,
  createTable,
  updateTable,
  deleteTable
};
