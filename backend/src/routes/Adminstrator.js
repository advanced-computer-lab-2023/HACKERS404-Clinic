const Doctor = require('../model/Doctor');
const mongoose = require('mongoose');
const HealthPackage = require('../model/HealthPackage');
const UserModel = require("../model/User.js");
const AdminModel = require("../model/Admin.js");
const getDoctors = async (req, res) => {
    try {
        const filter = {};
        const allDoctors = await Doctor.find(filter);
        res.status(200).json(allDoctors);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const addHealthPackage = async (req, res) => {
    try {
        const { name, price, doctorSessionDiscount, medicineDiscount, familyMemberDiscount } = req.body;
        const healthPackage = new HealthPackage({
            name,
            price,
            doctorSessionDiscount,
            medicineDiscount,
            familyMemberDiscount
        });
        await healthPackage.save();
        res.status(201).json({ message: 'Health package added successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const updateHealthPackage = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, price, doctorSessionDiscount, medicineDiscount, familyMemberDiscount } = req.body;
        const healthPackage = await HealthPackage.findByIdAndUpdate(id, {
            name,
            price,
            doctorSessionDiscount,
            medicineDiscount,
            familyMemberDiscount
        }, { new: true });
        res.status(200).json({ message: 'Health package updated successfully', healthPackage });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const deleteHealthPackage = async (req, res) => {
    try {
        const { id } = req.params;
        await HealthPackage.findByIdAndDelete(id);
        res.status(200).json({ message: 'Health package deleted successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getHealthPackages = async (req, res) => {
    try {
        const filter = {};
        const allHealthPackages = await HealthPackage.find(filter);
        res.status(200).json(allHealthPackages);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
    const getUnapprovedDoctors = async (req, res) => {
        try {
        const doctors = await Doctor.find({ status: 'pending' });
        res.json(doctors);
        } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
        }
    };
    const approveDoctor = async (req, res) => {
        try {
          const doctor = await Doctor.findById(req.params.id);
          if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
          }
          doctor.status = 'approved';
          await doctor.save();
          res.json({ message: 'Doctor approved', doctor });
        } catch (err) {
          console.error(err);
          res.status(500).json({ error: 'Internal Server Error' });
        }
      };
      const rejectDoctor = async (req, res) => {
        try {
          const doctor = await Doctor.findById(req.params.id);
          if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
          }
          doctor.status = 'rejected';
          await doctor.save();
          res.json({ message: 'Doctor rejected', doctor });
        } catch (err) {
          console.error(err);
          res.status(500).json({ error: 'Internal Server Error' });
        }
      };

const changePasswordforadmin = async (req, res) => {
    try {
       const { id } = req.params;       
       const { password } = req.body;  
       const updatedFields = {};
 
       if (!password) {
          return res.status(400).json({ message: 'Password is required' });
       }

       if (!/(?=.*[A-Z])(?=.*\d)/.test(password)) {
          return res.status(400).json({ message: 'Password must contain at least one capital letter and one number' });
       }

       updatedFields.password = password;
 
       const adminUser = await AdminModel.findByIdAndUpdate(id, updatedFields, { new: true });

       if (!adminUser) {
          return res.status(404).json({ message: 'User not found' });
       }
 
       res.status(200).json(adminUser);
    } catch (error) {
       console.error(error);
       res.status(500).json({ error: "Failed to update user." });
    }
};


module.exports = {
    getDoctors,
    addHealthPackage,
    updateHealthPackage,
    deleteHealthPackage,
    getHealthPackages,
    changePasswordforadmin,
    getUnapprovedDoctors, 
    approveDoctor,
    rejectDoctor
};
