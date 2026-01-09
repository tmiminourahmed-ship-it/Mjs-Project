const express = require('express');
const { create,
    getAllUsers,
    getUserById,
    getTotalInvestors
    } = require('../controllers/InvestorControllerSpatial.js');

const route = express.Router();
route.post("/", create);
route.get("/", getAllUsers);
route.get("/count", getTotalInvestors);
route.get("/:id", getUserById);

module.exports = route; 