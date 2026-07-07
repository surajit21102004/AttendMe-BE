const express = require('express');
const { testInsert } = require('../controllers/dbController');

const router = express.Router();

router.post('/test-insert', testInsert);

module.exports = router;
