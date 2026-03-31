const express = require('express');
const validate = require('../middlewares/validation.middleware');
const { loginAdmin, checkLoggedInStatus, logout, UserRegister } = require('../controllers/authController');
const checkAdmin = require('../middlewares/auth.middleware');
const authSchema = require('../validation/authSchema');

const router = express.Router();

router.post("/login", validate(authSchema), loginAdmin);

router.get("/isLoggedIn", checkAdmin, checkLoggedInStatus);

router.post("/register", UserRegister);

router.post("/logout", checkAdmin, logout);


module.exports = router;
