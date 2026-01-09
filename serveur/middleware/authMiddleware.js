const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ message: "Accès refusé. Aucun token fourni." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Ajouter les informations de l'utilisateur décodées à la requête
        next();
    } catch (error) {
        res.status(400).json({ message: "Token invalide." });
    }
};

module.exports = authMiddleware;