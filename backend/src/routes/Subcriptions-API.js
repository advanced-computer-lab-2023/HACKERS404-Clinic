const Subscription = require('../model/Subscription');
const PatientModel = require('../model/Patient');
const FamilyMemberModel = require('../model/FamilyMember');
const HealthPackage = require('../model/HealthPackage');

const mongoose = require('mongoose');

const createSubscription = async (req, res) => {
    try {
      const { patientID, familyMemberIDs, healthPackageID } = req.body;
  
      // Validate patientID
      const patient = await PatientModel.findById(patientID);
      if (!patient) {
        return res.status(400).json({ error: 'Invalid patient ID' });
      }
  
      // Validate familyMemberIDs
      if (!Array.isArray(familyMemberIDs)) {
        return res.status(400).json({ error: 'familyMemberIDs should be an array' });
      }
        
      // Validate healthPackageID
      const healthPackage = await HealthPackage.findById(healthPackageID);
      if (!healthPackage) {
        return res.status(400).json({ error: 'Invalid health package ID' });
      }
  
      const familyMemberObjectIds = familyMemberIDs.map(id => mongoose.Types.ObjectId.createFromHexString(id));
        for (let id of familyMemberObjectIds) {
            const familyMember = await FamilyMemberModel.findById(id);
            if (familyMember) {
            familyMember.healthPackage = healthPackage.name;
            await familyMember.save();
            }
        }
  
      const subscription = new Subscription({
        patientID,
        familyMemberIDs: familyMemberObjectIds,
        healthPackageID,
        familyMemberDiscount: healthPackage.familyMemberDiscount
      });
      await subscription.save();
  
      // Modify patient attributes
      patient.healthPackage = healthPackage.name;
      await patient.save();
  
      res.status(201).json(subscription);
    } catch (error) {
      console.error(error); // Log the error details for debugging
      res.status(500).json({ error: 'Failed to create subscription', message: error.message });
    }
  };
  
  // Read a specific subscription
  const getSubscription = async (req, res) => {
    try {
      const subscription = await Subscription.findById(req.params.id);
      if (!subscription) {
        return res.status(404).json({ error: 'Subscription not found' });
      }
      res.json(subscription);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch subscription' });
    }
  };
  
  // Update a subscription
  const updateSubscription = async (req, res) => {
    try {
      const { patientID, familyMemberIDs, healthPackageID } = req.body;
      const healthPackage = await HealthPackage.findById(healthPackageID);
      const subscription = await Subscription.findByIdAndUpdate(
        req.params.id,
        { patientID, familyMemberIDs, healthPackageID, familyMemberDiscount: healthPackage.familyMemberDiscount },
        { new: true }
      );
      if (!subscription) {
        return res.status(404).json({ error: 'Subscription not found' });
      }
      res.json(subscription);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update subscription' });
    }
  };
  
  // Delete a subscription
  const deleteSubscription = async (req, res) => {
    try {
      const subscription = await Subscription.findByIdAndDelete(req.params.id);
      if (!subscription) {
        return res.status(404).json({ error: 'Subscription not found' });
      }
      res.json({ message: 'Subscription deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete subscription' });
    }
  };

    // Cancel a subscription
    const cancelSubscription = async (req, res) => {
      try {
        const { patientID, healthPackageID } = req.body;
        console.log('Cancel Subscription Request:', { patientID });

        const result = await Subscription.deleteMany({ patientID });
        if (result.deletedCount === 0) {
          console.log('No subscriptions found');
          return res.status(404).json({ error: 'No subscriptions found' });
        }
    
        // Set healthPackage to "None" for the patient
        const patient = await PatientModel.findById(patientID);
        if (patient) {
          patient.healthPackage = 'None';
          await patient.save();
        }
    
        // Set healthPackage to "None" for the family members
        const familyMembers = await FamilyMemberModel.find({ patientID });
        for (let familyMember of familyMembers) {
          familyMember.healthPackage = 'None';
          await familyMember.save();
        }
    
        console.log('Subscriptions and health packages cancelled successfully');
        res.json({ message: 'Subscriptions and health packages cancelled successfully' });
      } catch (error) {
        console.error('Failed to cancel subscriptions and health packages:', error);
        res.status(500).json({ error: 'Failed to cancel subscriptions and health packages' });
      }
    };
  
  module.exports = {
    createSubscription,
    getSubscription,
    updateSubscription,
    deleteSubscription,
    cancelSubscription
  };