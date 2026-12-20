const express = require('express');
const router = express.Router();
const { getAllGigs, getGigById } = require('../controllers/gigController');

router.get('/', getAllGigs);

router.get('/:id', getGigById);

module.exports = router;
