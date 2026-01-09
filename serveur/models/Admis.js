const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const stateEnum = [
    "أريانة", "باجة", "بن عروس", "بنزرت", "قابس", "قفصة", "جندوبة", 
    "القيروان", "القصرين", "قبلي", "الكاف", "مدنين", "المهدية", 
    "منوبة", "المنستير", "نابل", "صفاقس", "سيدي بوزيد", "سليانة", 
    "سوسة", "تطاوين", "توزر", "تونس", "زغوان"
];

const AdmisSchema = new mongoose.Schema({
    idAdmis: {
        type: String,
        required: true,
        unique: true
    },
    state: {
        type: String,
        required: true,
        enum: stateEnum // Vérification que la valeur fait partie de stateEnum
    },
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true }); // Ajout de timestamps

module.exports = mongoose.model('Admis', AdmisSchema);