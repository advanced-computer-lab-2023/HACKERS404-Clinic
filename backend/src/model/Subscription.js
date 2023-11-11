const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const subscriptionSchema = new Schema({
    patientID: {
        type: Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    familyMemberIDs: [{
        type: Schema.Types.ObjectId,
        ref: 'FamilyMember'
    }],
    healthPackageID: {
        type: Schema.Types.ObjectId,
        ref: 'HealthPackage',
        required: true
    }
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);

module.exports = Subscription;