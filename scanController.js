const Scan = require('../models/scanHistoryModel');
const User = require('../models/userModel');

const addScan = async (req, res) => {
  try {
    const { user_id, product_id, eco_score, alternative_suggested } = req.body;

    const newScan = await Scan.create({
      user_id,
      product_id,
      eco_score,
      alternative_suggested,
      date_time: new Date()
    });

    // ✅ Coin logic
    let coinsToAdd = 0;
    if (eco_score < 50) {
      coinsToAdd = 10;
    }

    await User.findByIdAndUpdate(user_id, {
      $inc: { coins: coinsToAdd, plastic_footprint_total: 1 },
      $push: { history: product_id }
    });

    res.status(201).json({
      message: `Scan saved. ${coinsToAdd} coins added.`,
      scan: newScan
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { addScan };