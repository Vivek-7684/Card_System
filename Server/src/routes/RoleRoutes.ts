const { createRole } = require('../controllers/roleController');
const express = require('express');

const router = express.Router();

router.post("/create", createRole);

module.exports = router;