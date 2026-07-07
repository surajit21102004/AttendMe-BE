const express = require('express');
const { env, dbCheck } = require('../controllers/debugController');
const router = express.Router();

router.get('/env', env);
router.get('/db-check', dbCheck);

module.exports = router;
