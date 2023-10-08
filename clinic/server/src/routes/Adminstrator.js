const Doctor = require('../model/Doctor');
const mongoose = require('mongoose');
const HealthPackage = require('../model/HealthPackage');

const getDoctors = async (req, res) => {
    try {
        const filter = {};
        const allDoctors = await Doctor.find(filter).populate('healthPackage');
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

module.exports = {
    getDoctors,
    addHealthPackage,
    updateHealthPackage,
    deleteHealthPackage,
    getHealthPackages
};
