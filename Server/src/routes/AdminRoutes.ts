import express from 'express';
const router = express.Router();
const adminCtrl = require('../controllers/adminController');
const { CheckPermission } = require('../middlewares/auth.middleware');

// Routes for Super Admin
router.get("/permissions", CheckPermission('permission_view'), adminCtrl.fetchGroupedList);
router.post("/roles", CheckPermission('role_create'), adminCtrl.createRoleWithPermissions);
router.post("/assign-access", CheckPermission('user_edit'), adminCtrl.assignUserAccess);

module.exports = router;