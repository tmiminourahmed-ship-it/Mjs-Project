const User = require("../models/InvestorModel.js");

const create = async (req, res) => {
    try {
      console.log('Données reçues pour créationnnn :', req.body);
      const newUser = new User(req.body);
      const saveData = await newUser.save();
      res.status(200).json({ message: 'User created successfully.' });
    } catch (error) {
      console.error('Erreur lors de la création :', error.message);
      res.status(500).json({ errorMessage: error.message });
    }
};
  

const getAllUsers = async (req, res) => {
    try {
        const userData = await User.find();
        if (!userData || userData.length === 0) {
            return res.status(404).json({ message: "User data not found" });
        }
        res.status(200).json(userData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const id = req.params.id;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(userExist);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};

 
const getTotalInvestors = async (req, res) => {
    try {
        const investorsByYear = await User.aggregate([
            {
                $group: {
                    _id: { $year: "$createdAt" },
                    total: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } } // Tri par année croissante
        ]);

        res.json(investorsByYear);
    } catch (error) {
        res.status(500).json({ errorMessage: "Une erreur est survenue lors du comptage des investisseurs." });
    }
};




 

module.exports = {
    create,
    getAllUsers,
    getUserById,
    getTotalInvestors 
    
};

















  