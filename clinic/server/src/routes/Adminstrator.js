const Doctor = require('../model/Doctor');
const mongoose = require('mongoose');

const getDoctors = async (req, res) => {
    try {
        const filter = {};
        const allDoctors = await Doctor.find(filter);
        res.status(200).json(allDoctors);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

module.exports = {getDoctors};
