const { query } = require('../config/db');
const { sendReservationEmail } = require('../services/emailService');
const { generateReservationReceiptPDF } = require('../services/receiptService');

// @desc Get Reservations
// @route GET /api/reservations
const getReservations = async (req, res) => {
  try {
    const { user_id, role } = req.user;
    const { status, date } = req.query;

    let sql = `
      SELECT r.*, u.name AS customer_name, u.email, u.phone, t.table_number, t.capacity
      FROM reservations r
      JOIN users u ON r.customer_id = u.user_id
      JOIN tables t ON r.table_id = t.table_id
    `;
    const params = [];
    const conditions = [];

    // Filter by customer if role is customer
    if (role === 'customer') {
      conditions.push('r.customer_id = ?');
      params.push(user_id);
    }

    if (status) {
      conditions.push('r.status = ?');
      params.push(status);
    }

    if (date) {
      conditions.push('r.reservation_date = ?');
      params.push(date);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    sql += ' ORDER BY r.reservation_date DESC, r.reservation_time DESC';

    const reservations = await query(sql, params);
    res.json({ success: true, count: reservations.length, reservations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch reservations', error: error.message });
  }
};

// @desc Create Reservation
// @route POST /api/reservations
const createReservation = async (req, res) => {
  try {
    const customer_id = req.user.user_id;
    const { table_id, reservation_date, reservation_time, number_of_people, special_request } = req.body;

    if (!reservation_date || !reservation_time || !number_of_people) {
      return res.status(400).json({ success: false, message: 'Date, time, and number of guests are required' });
    }

    let targetTableId = table_id;
    let assignedTableNumber = '';

    // If specific table selected, verify capacity and availability
    if (targetTableId) {
      const selectedTables = await query('SELECT * FROM tables WHERE table_id = ?', [targetTableId]);
      if (!selectedTables || selectedTables.length === 0) {
        return res.status(400).json({ success: false, message: 'Selected table not found' });
      }
      const table = selectedTables[0];
      assignedTableNumber = table.table_number;

      if (table.capacity < number_of_people) {
        return res.status(400).json({
          success: false,
          message: `Selected table (${table.table_number}) capacity is ${table.capacity}, but party size is ${number_of_people}.`
        });
      }

      // Check double booking for same table, date & time
      const conflicts = await query(
        `SELECT * FROM reservations WHERE table_id = ? AND reservation_date = ? AND reservation_time = ? AND status IN ('pending', 'confirmed')`,
        [targetTableId, reservation_date, reservation_time]
      );
      if (conflicts && conflicts.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Selected table is already booked for ${reservation_date} at ${reservation_time}. Please pick another time or table.`
        });
      }
    } else {
      // Auto-assign suitable available table based on capacity
      const suitableTables = await query(
        `SELECT * FROM tables WHERE capacity >= ? AND status != 'maintenance' ORDER BY capacity ASC`,
        [number_of_people]
      );

      if (!suitableTables || suitableTables.length === 0) {
        return res.status(400).json({ success: false, message: 'No tables available for this party size.' });
      }

      // Find first table without conflict
      for (const t of suitableTables) {
        const conflicts = await query(
          `SELECT * FROM reservations WHERE table_id = ? AND reservation_date = ? AND reservation_time = ? AND status IN ('pending', 'confirmed')`,
          [t.table_id, reservation_date, reservation_time]
        );
        if (!conflicts || conflicts.length === 0) {
          targetTableId = t.table_id;
          assignedTableNumber = t.table_number;
          break;
        }
      }

      if (!targetTableId) {
        return res.status(400).json({
          success: false,
          message: 'All suitable tables are fully booked for this date and time slot.'
        });
      }
    }

    const result = await query(
      `INSERT INTO reservations (customer_id, table_id, reservation_date, reservation_time, number_of_people, status, special_request)
       VALUES (?, ?, ?, ?, ?, 'confirmed', ?)`,
      [customer_id, targetTableId, reservation_date, reservation_time, number_of_people, special_request || '']
    );

    const reservationId = result.insertId || Date.now();

    const newReservationDetails = {
      reservation_id: reservationId,
      customer_id,
      table_id: targetTableId,
      table_number: assignedTableNumber,
      reservation_date,
      reservation_time,
      number_of_people,
      status: 'confirmed',
      special_request: special_request || ''
    };

    // Update table status to reserved
    await query(`UPDATE tables SET status = 'reserved' WHERE table_id = ?`, [targetTableId]);

    // Send async confirmation email
    sendReservationEmail(req.user.email, newReservationDetails).catch(err => console.error(err));

    res.status(201).json({
      success: true,
      message: 'Reservation booked successfully!',
      reservation: newReservationDetails
    });
  } catch (error) {
    console.error('Create Reservation Error:', error);
    res.status(500).json({ success: false, message: 'Failed to create reservation', error: error.message });
  }
};

// @desc Update Reservation Status (Admin/Manager or Owner cancel)
// @route PUT /api/reservations/:id
const updateReservationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const { user_id, role } = req.user;

    const existing = await query('SELECT * FROM reservations WHERE reservation_id = ?', [id]);
    if (!existing || existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    const reservation = existing[0];

    // Customer can only cancel their own reservation
    if (role === 'customer' && reservation.customer_id !== user_id) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this reservation' });
    }

    await query('UPDATE reservations SET status = ? WHERE reservation_id = ?', [status, id]);

    // If cancelled or completed, release table status to available
    if (['cancelled', 'completed'].includes(status)) {
      await query(`UPDATE tables SET status = 'available' WHERE table_id = ?`, [reservation.table_id]);
    } else if (status === 'confirmed') {
      await query(`UPDATE tables SET status = 'reserved' WHERE table_id = ?`, [reservation.table_id]);
    }

    res.json({ success: true, message: `Reservation status updated to '${status}'` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update reservation', error: error.message });
  }
};

// @desc Download Reservation Receipt (PDF)
// @route GET /api/reservations/:id/receipt
const downloadReceipt = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await query(
      `SELECT r.*, t.table_number FROM reservations r JOIN tables t ON r.table_id = t.table_id WHERE r.reservation_id = ?`,
      [id]
    );

    if (!existing || existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Reservation record not found' });
    }

    const reservation = existing[0];
    const user = { name: req.user.name, email: req.user.email, phone: req.user.phone || '' };

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=reservation-receipt-#${id}.pdf`);

    await generateReservationReceiptPDF(reservation, user, res);
  } catch (error) {
    console.error('Receipt Generation Error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate receipt PDF', error: error.message });
  }
};

module.exports = {
  getReservations,
  createReservation,
  updateReservationStatus,
  downloadReceipt
};
