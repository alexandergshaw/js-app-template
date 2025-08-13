const express = require('express');
const router = express.Router();
const MainController = require('../controllers/mainController');

// Create an instance of the controller
const mainController = new MainController();

// Define API routes
router.get('/', mainController.getData.bind(mainController));
router.post('/', mainController.createData.bind(mainController));

module.exports = router;