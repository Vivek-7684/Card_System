const express = require('express');
const validate = require('../middlewares/validation.middleware');
const { loginAdmin, checkLoggedInStatus, logout, UserRegister } = require('../controllers/authController');
const { CheckPermission } = require('../middlewares/auth.middleware');
const authSchema = require('../validation/authSchema');

const router = express.Router();

router.post("/login", validate(authSchema), loginAdmin);

router.get("/isLoggedIn", checkLoggedInStatus);

router.post("/register", UserRegister);

router.post("/logout", logout);


module.exports = router;
