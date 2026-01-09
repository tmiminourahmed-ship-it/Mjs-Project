const mongoose = require('mongoose');

const DebutSportSchema = new mongoose.Schema({
    dateInscription: {
        type: Date,
        default: Date.now // Date d'inscription par défaut à la création
    },
    fichiersPDF: {
        type: [String], // Tableau de chaînes pour stocker les chemins des fichiers PDF
        default: Array(9).fill(null) // Initialiser avec 9 emplacements vides (null)
    }
});

module.exports = mongoose.model('DebutSport', DebutSportSchema);