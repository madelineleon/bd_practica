const express = require('express');
const router = express.Router();
const personalController = require('../controllers/personalController');

router.get('/', personalController.listar);
router.post('/personal', personalController.guardar);

module.exports = router;