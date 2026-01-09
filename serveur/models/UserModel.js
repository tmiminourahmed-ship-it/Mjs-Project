const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Liste des états (villes)
const stateEnum = [
  "أريانة", "باجة", "بن عروس", "بنزرت", "قابس", "قفصة", "جندوبة", 
  "القيروان", "القصرين", "قبلي", "الكاف", "مدنين", "المهدية", 
  "منوبة", "المنستير", "نابل", "صفاقس", "سيدي بوزيد", "سليانة", 
  "سوسة", "تطاوين", "توزر", "تونس", "زغوان"
];

const UserSchema = new mongoose.Schema({
  idUser: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true // Supprime les espaces inutiles
  },
  username: { 
    type: String, 
    required: true,
    trim: true
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true,
    lowercase: true, // Convertit l'email en minuscules
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Veuillez fournir un email valide"] // Validation de l'email
  },
  password: { 
    type: String, 
    required: true,
    minlength: [6, "Le mot de passe doit contenir au moins 6 caractères"] // Validation de la longueur du mot de passe
  },
  dateOfBirth: { 
    type: Date, 
    required: true,
    validate: {
      validator: function (value) {
        // Vérifier que la date de naissance est dans le passé
        return value < new Date();
      },
      message: "La date de naissance doit être dans le passé."
    }
  },
  state: { 
    type: String, 
    enum: stateEnum, 
    required: true,
    trim: true
  }
}, { timestamps: true });

// Middleware pour hacher le mot de passe avant de sauvegarder l'utilisateur
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next(); // Ne pas hacher si le mot de passe n'est pas modifié
  try {
    const salt = await bcrypt.genSalt(10); // Générer un salt
    this.password = await bcrypt.hash(this.password, salt); // Hacher le mot de passe
    next();
  } catch (error) {
    next(error);
  }
});

// Méthode pour comparer les mots de passe
UserSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);