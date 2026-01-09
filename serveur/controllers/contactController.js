const Contact = require("../models/Contact");

// Soumettre le formulaire de contact
exports.submitContactForm = async (req, res) => {
  try {
    const { firstname, lastname, email, phone, message } = req.body;

    const newContact = new Contact({
      firstname,
      lastname,
      email,
      phone,
      message
    });

    await newContact.save();

    res.status(201).json({
      message: "Votre message a été envoyé avec succès.",
      contact: newContact
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'envoi du message." });
  }
};

// Récupérer tous les contacts
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des contacts." });
  }
};

// Récupérer un contact par son ID
exports.getContactById = async (req, res) => {
  const { id } = req.params;
  
  try {
    const contact = await Contact.findById(id);
    
    if (!contact) {
      return res.status(404).json({ message: "Contact non trouvé." });
    }

    res.status(200).json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du contact." });
  }
};
