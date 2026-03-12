const express = require('express');
const router = express.Router();
const { getIpCheck, getBreachCheck, getAuditLogs } = require('../controllers/securityController');
const { protect } = require('../middleware/authMiddleware');

router.get('/ip-check', getIpCheck);
router.post('/breach-check', getBreachCheck);
router.get('/audit-logs', protect, getAuditLogs);

module.exports = router;
