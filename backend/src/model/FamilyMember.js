const mongoose = require("mongoose");
// mongoose.connection = mongoose.connection.useDb("Clinic");
const Schema = mongoose.Schema;

const familyMemberSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    nationalID: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    relation: {
        type: String,
        required: true
    },
    patientID: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "Patient"
    }
});

const FamilyMember = mongoose.model('FamilyMember', familyMemberSchema);
module.exports = FamilyMember;