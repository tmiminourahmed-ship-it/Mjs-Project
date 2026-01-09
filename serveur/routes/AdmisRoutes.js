const express = require('express');
const router = express.Router();
const authController = require('../controllers/AdmisControllers');
const authMiddleware = require('../middleware/authMiddleware');

// Route d'enregistrement
router.post('/register', authController.register);

// Route de connexion
router.post('/login', authController.login);

// Route protégée (exemple)
router.get('/profile', authMiddleware, authController.getProfile);

module.exports = router;