const express = require("express");
const { create, login, getAllUsers, getUserById, update,deleteUserById } = require("../controllers/AuthController");
const authMiddleware = require("../middleware/authMiddleware");
const User = require('../models/UserModel'); 
const router = express.Router();

// Routes
router.post("/register", create); // Route pour enregistrer un utilisateur
router.post("/login", login);     // Route pour se connecter
router.get("/", authMiddleware, getAllUsers);     // Route pour obtenir tous les utilisateurs (protégée)
router.get("/:id", authMiddleware, getUserById);  // Route pour obtenir un utilisateur par ID (protégée)
router.put("/:id", authMiddleware, update);       // Route pour mettre à jour un utilisateur par ID (protégée)
// Route pour obtenir le nombre total de clients
router.get('/clients/count', async (req, res) => {
    try {
      const totalClients = await User.countDocuments();  // Compte le nombre de documents dans la collection 'users'
      res.status(200).json({ totalClients });  // Retourne le nombre total de clients
    } catch (error) {
      console.error("Erreur lors de la récupération du nombre de clients:", error);
      res.status(500).json({ errorMessage: "Erreur lors de la récupération du nombre de clients." });
    }
  });
router.delete("/:id", authMiddleware, deleteUserById); // Supprimer un utilisateur par ID (protégé)

module.exports = router;