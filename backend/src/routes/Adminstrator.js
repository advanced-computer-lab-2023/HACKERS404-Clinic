const Doctor = require('../model/Doctor');
const mongoose = require('mongoose');
const HealthPackage = require('../model/HealthPackage');
const User = require("../model/User.js");
const Admin = require("../model/Admin.js");
const Patient = require("../model/Patient.js");
const UserModel = require("../model/User.js");
const bcrypt = require('bcrypt');
const getDoctors = async (req, res) => {
    try {
        const filter = {};
        const allDoctors = await Doctor.find(filter);
        res.status(200).json(allDoctors);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getAdmin = async (req, res) => {
    try {
        const excludeAdminId = req.params.id; // Get the ID to exclude from the request parameters
        const filter = { _id: { $ne: excludeAdminId } };
        const allAdmin = await Admin.find(filter);
        res.status(200).json(allAdmin);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const removeAdmin = async (req, res) => {
    try {
       const AdminId = req.params.id; // Extract the doctor ID from the request parameters
       const deletedAdmin = await Admin.findByIdAndDelete(AdminId);
       const user = await UserModel.findByIdAndDelete(  deletedAdmin.userData)
 
       if (!deletedAdmin) {
          return res.status(404).json({ message: 'Admin not found' });
       }
 
       res.status(200).json({ message: 'Admin removed Successfully' });
    } catch (error) {
       res.status(500).json({ error: error.message });
    }
 } 

const getPatients = async (req, res) => {
    try {
        const filter = {};
        const allPatients = await Patient.find(filter);
        res.status(200).json(allPatients);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const removeDoctor = async (req, res) => {
    try {
       const doctorId = req.params.id; // Extract the doctor ID from the request parameters
       const deleteddoctor = await Doctor.findByIdAndDelete(doctorId);
       const user = await UserModel.findByIdAndDelete(  deleteddoctor.userData)
 
       if (!deleteddoctor) {
          return res.status(404).json({ message: 'Doctor not found' });
       }
 
       res.status(200).json({ message: 'Doctor removed Successfully' });
    } catch (error) {
       res.status(500).json({ error: error.message });
    }
 } 


 
 const removePatient = async (req, res) => {
    try {
        const patientId = req.params.id; // Extract the patient ID from the request parameters
        const deletedPatient = await Patient.findByIdAndDelete(patientId);

        if (!deletedPatient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        // Check if userData exists in deletedPatient before accessing it
        const user = deletedPatient.userData ? await UserModel.findByIdAndDelete(deletedPatient.userData) : null;

        if (!user) {
            return res.status(404).json({ message: 'User not found for the deleted patient' });
        }

        res.status(200).json({ message: 'Patient removed Successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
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

const createAdmin = async(req, res) => {
    try{
        const {username, password, email} = req.body;
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = await UserModel.create({
            username: username,
            password: hashedPassword,
            userType: "Admin"
        });
        const newAdmin = await Admin.create({
            username: username,
            password: hashedPassword,
            email: email,
            userData: newUser._id
        });
        res.status(200).json(newAdmin);
    }catch (error){
        res.status(400).json(error);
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
            const { markup } = req.body;
            if (!doctor) {
                return res.status(404).json({ error: 'Doctor not found' });
            }
            doctor.status = 'approved';
            doctor.markup = markup;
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
    const { email, password } = req.body;
    const lowerCaseEmail = email;
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    try {
        // Update password in Admin model
        const updatedAdmin = await Admin.findOneAndUpdate(
            { email: lowerCaseEmail }, 
            { password: hashedPassword },
            { new: true }
        );

        if (!updatedAdmin) {
            return res.status(404).json({ success: false, message: 'Admin not found' });
        }

        // Assuming 'userData' is the field in Admin model that refers to User model
        // Update password in User model
        const updatedUser = await User.findOneAndUpdate(
            { _id: updatedAdmin.userData },
            { password: hashedPassword },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: 'Associated user account not found' });
        }

        res.json({
            success: true,
            message: 'Admin password updated successfully',
            adminID: updatedAdmin._id,
            userID: updatedUser._id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server error' });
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
    rejectDoctor,
    createAdmin,
    removeDoctor,
    removePatient,
    getPatients,
    removeAdmin,
    getAdmin
};