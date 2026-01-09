const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admis = require('../models/Admis'); // Modifie le chemin selon ta structure

// Controller pour l'enregistrement
exports.register = async (req, res) => {
    try {
        const { idAdmis, password, name, state } = req.body;

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await Admis.findOne({ idAdmis });
        if (existingUser) {
            return res.status(400).json({ message: "Cet ID Admis est déjà utilisé" });
        }

        // Hasher le mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Créer un nouvel utilisateur
        const newUser = new Admis({
            idAdmis,
            password: hashedPassword,
            name,
            state
        });

        await newUser.save();
        res.status(201).json({ message: "Utilisateur créé avec succès" });

    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l'enregistrement", error: error.message });
    }
};

// Controller pour le login
exports.login = async (req, res) => {
    try {
        const { idAdmis, password } = req.body;

        // Trouver l'utilisateur
        const user = await Admis.findOne({ idAdmis });
        if (!user) {
            return res.status(400).json({ message: "Identifiants invalides" });
        }

        // Vérifier le mot de passe
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Identifiants invalides" });
        }

        // Générer le token JWT
        const token = jwt.sign(
            { idAdmis: user.idAdmis, id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ 
            token,
            user: {
                idAdmis: user.idAdmis,
                name: user.name,
                state: user.state
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la connexion", error: error.message });
    }
};

// Controller protégé (exemple)
exports.getProfile = async (req, res) => {
    try {
        const user = await Admis.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};