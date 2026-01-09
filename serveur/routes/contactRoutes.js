const express = require("express");
const router = express.Router();
const { submitContactForm, getAllContacts, getContactById } = require("../controllers/contactController");

// Route pour soumettre le formulaire de contact
router.post("/contact", submitContactForm);

// Route pour récupérer tous les contacts
router.get("/contacts", getAllContacts);

// Route pour récupérer un contact par son ID
router.get("/contact/:id", getContactById);

module.exports = router;
