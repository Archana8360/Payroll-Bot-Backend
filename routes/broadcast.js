const express = require('express');
const router = express.Router();
const { sendBroadcast } = require('../controllers/broadcastController');
const { protect } = require('../middleware/authMiddleware');

// POST /broadcast
router.post('/', protect,sendBroadcast);

module.exports = router;
