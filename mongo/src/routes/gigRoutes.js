const express = require('express');
const router = express.Router();
const { getAllGigs, getGigById, createGig, updateGig, deleteGig } = require('../controllers/gigController');

router.get('/', getAllGigs);
router.get('/:id', getGigById);
router.post('/', createGig);
router.patch('/:id', updateGig);
router.delete('/:id', deleteGig);

module.exports = router;
