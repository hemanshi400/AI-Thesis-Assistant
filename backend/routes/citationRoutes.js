const express = require('express');
const router = express.Router();
const citationController = require('../controllers/citationController');

router.get('/', citationController.searchCitationSuggestions);

module.exports = router;
