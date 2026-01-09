const User = require("../models/UserModel");
const jwt = require('jsonwebtoken');

// Créer un nouvel utilisateur (Register)
const create = async (req, res) => {
    const { idUser, username, email, password, dateOfBirth, state } = req.body;

    // Vérifier si tous les champs sont fournis
    if (!idUser || !username || !email || !password || !dateOfBirth || !state) {
        return res.status(400).json({ message: "Tous les champs (idUser, username, email, password, dateOfBirth, state) sont obligatoires." });
    }

    try {
        // Vérifier si l'utilisateur existe déjà (par email ou idUser)
        const existingUserByEmail = await User.findOne({ email });
        const existingUserById = await User.findOne({ idUser });

        if (existingUserByEmail) {
            return res.status(400).json({ message: "Cet email est déjà utilisé." });
        }
        if (existingUserById) {
            return res.status(400).json({ message: "Cet idUser est déjà utilisé." });
        }

        // Créer un nouvel utilisateur (le mot de passe sera haché automatiquement par le modèle)
        const newUser = new User({
            idUser,
            username,
            email,
            password,
            dateOfBirth,
            state,
        });

        // Sauvegarder l'utilisateur dans la base de données
        const savedUser = await newUser.save();
        res.status(201).json({ message: "Utilisateur créé avec succès", data: savedUser });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// Récupérer tous les utilisateurs
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        if (!users || users.length === 0) {
            return res.status(404).json({ message: "Aucun utilisateur trouvé." });
        }
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// Récupérer un utilisateur par ID
const getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "Utilisateur non trouvé." });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// Login utilisateur
const login = async (req, res) => {
    const { idUser, password } = req.body;

    // Vérifier si tous les champs sont fournis
    if (!idUser || !password) {
        return res.status(400).json({ message: "L'idUser et le mot de passe sont obligatoires." });
    }

    try {
        // Vérifier si l'utilisateur existe par idUser
        const user = await User.findOne({ idUser });
        if (!user) {
            return res.status(404).json({ message: "Utilisateur non trouvé." });
        }

        // Vérifier le mot de passe
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Identifiants invalides." });
        }

        // Créer un token JWT
        const token = jwt.sign(
            { userId: user._id, idUser: user.idUser },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' } // Durée de validité configurable
        );

        // Réponse de succès avec le token et les informations de l'utilisateur
        res.status(200).json({
            message: "Connexion réussie",
            token: token,
            user: {
                id: user._id,
                idUser: user.idUser,
                username: user.username,
                email: user.email,
                dateOfBirth: user.dateOfBirth,
                state: user.state,
            },
        });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

// Mettre à jour un utilisateur par ID
const update = async (req, res) => {
    const { id } = req.params;
    const { username, email, password, dateOfBirth, state } = req.body;

    try {
        // Vérifier si l'utilisateur existe
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "Utilisateur non trouvé." });
        }

        // Validation des données
        if (email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return res.status(400).json({ message: "Veuillez fournir un email valide." });
            }

            // Vérifier si l'email est déjà utilisé par un autre utilisateur
            const existingUserByEmail = await User.findOne({ email });
            if (existingUserByEmail && existingUserByEmail._id.toString() !== id) {
                return res.status(400).json({ message: "Cet email est déjà utilisé." });
            }
        }

        if (dateOfBirth && new Date(dateOfBirth) >= new Date()) {
            return res.status(400).json({ message: "La date de naissance doit être dans le passé." });
        }

        // Mettre à jour les champs fournis
        if (username) user.username = username;
        if (email) user.email = email;
        if (password) user.password = password; // Le mot de passe sera haché automatiquement par le modèle
        if (dateOfBirth) user.dateOfBirth = dateOfBirth;
        if (state) user.state = state;

        // Sauvegarder les modifications
        const updatedUser = await user.save();

        // Renvoyer une réponse sans le mot de passe
        const userResponse = {
            id: updatedUser._id,
            idUser: updatedUser.idUser,
            username: updatedUser.username,
            email: updatedUser.email,
            dateOfBirth: updatedUser.dateOfBirth,
            state: updatedUser.state,
        };

        res.status(200).json({ message: "Utilisateur mis à jour avec succès", data: userResponse });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};
const deleteUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ message: "Utilisateur non trouvé." });
        }
        res.status(200).json({ message: "Utilisateur supprimé avec succès." });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

module.exports = {
    create,
    login,
    getAllUsers,
    getUserById,
    update,
    deleteUserById
};