const { createRole } = require('../controllers/roleController');
const express = require('express');

const router = express();

router.post("/create", createRole);

module.exports = router;