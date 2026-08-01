const { query } = require('../config/db');

// @desc Get Restaurant Info
// @route GET /api/restaurants
const getRestaurantInfo = async (req, res) => {
  try {
    const restaurants = await query('SELECT * FROM restaurants WHERE restaurant_id = 1');
    if (restaurants && restaurants.length > 0) {
      return res.json({ success: true, restaurant: restaurants[0] });
    }
    // Fallback default
    res.json({
      success: true,
      restaurant: {
        restaurant_id: 1,
        restaurant_name: "L'Étoile Gourmet Bistro & Lounge",
        address: "742 Evergreen Terrace, Downtown Food District, NY 10001",
        phone: "+1 (555) 839-2000",
        email: "reservations@gourmetbistro.com",
        opening_time: "11:00:00",
        closing_time: "23:00:00",
        description: "Award-winning fine dining experience fusing classic French techniques with modern artisanal flavors.",
        image: "bistro-main.jpg"
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch restaurant details', error: error.message });
  }
};

// @desc Update Restaurant Info (Admin only)
// @route PUT /api/restaurants/:id
const updateRestaurantInfo = async (req, res) => {
  try {
    const { restaurant_name, address, phone, email, opening_time, closing_time, description } = req.body;
    
    await query(
      `UPDATE restaurants SET restaurant_name = ?, address = ?, phone = ?, email = ?, opening_time = ?, closing_time = ?, description = ? WHERE restaurant_id = 1`,
      [restaurant_name, address, phone, email, opening_time, closing_time, description]
    );

    res.json({
      success: true,
      message: 'Restaurant details updated successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update restaurant info', error: error.message });
  }
};

module.exports = {
  getRestaurantInfo,
  updateRestaurantInfo
};
