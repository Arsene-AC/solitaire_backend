const express = require('express');
const { getCards, findState, changeState, resetState, correctCard } = require('../controllers/state');

const router = express.Router();

// router.get('/api/getState', getState);
router.get('/api/findState', findState);
router.get('/api/getCards', getCards);
router.post('/api/changeState', changeState);
router.post('/api/resetState', resetState);
router.post('/api/correctCard', correctCard);

module.exports = router;