const express = require('express');
const router = express.Router();
const path = require('path');
const MainController = require('../controllers/mainController');

// Create an instance of the controller
const mainController = new MainController();

// Home route - serve the main HTML page
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../../public/index.html'));
});

// You can add more page routes here as needed

module.exports = router;