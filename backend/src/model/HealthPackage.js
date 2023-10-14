const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const healthPackageSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    doctorSessionDiscount: {
        type: Number,
        required: true
    },
    medicineDiscount: {
        type: Number,
        required: true
    },
    familyMemberDiscount: {
        type: Number,
        required: true
    }
});

const HealthPackage = mongoose.model('HealthPackage', healthPackageSchema);
module.exports = HealthPackage;