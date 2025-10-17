const express = require('express');
const router = express.Router();
const { handleWhatsAppMessage } = require('../controllers/whatsappController');


// POST /whatsapp webhook
router.post('/', handleWhatsAppMessage);

module.exports = router;
