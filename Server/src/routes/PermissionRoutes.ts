const { createPermission } = require('../controllers/permissionController');
const express = require('express');

const router = express();

router.post("/create", createPermission);

module.exports = router;