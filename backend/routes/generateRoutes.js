const express = require('express');
const router = express.Router();
const generateController = require('../controllers/generateController');

router.post('/introduction', generateController.generateIntroduction);
router.post('/literature', generateController.generateLiterature);
router.post('/full', generateController.generateFull);
router.post('/section', generateController.generateSection);
router.get('/citations', generateController.searchCitations);

module.exports = router;
