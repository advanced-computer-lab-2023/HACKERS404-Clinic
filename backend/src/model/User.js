const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    userType: {
        type: String,
        required: true,
        enum: ["Doctor", "Patient", "Admin", "Pharmacist"]
    },
    contractstatus: {
        type: String,
        required:false,
        enum: ["pending", "accepted", "rejected"],
        default: "pending"
    }

});

const User = mongoose.model('User', userSchema);
module.exports = User;