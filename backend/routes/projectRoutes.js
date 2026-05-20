const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', projectController.createDraft);
router.get('/', projectController.getDrafts);
router.get('/:id', projectController.getDraftById);

module.exports = router;
