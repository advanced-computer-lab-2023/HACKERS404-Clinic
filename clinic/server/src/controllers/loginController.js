const Admin = require('../model/Admin');
const Doctor = require('../model/Doctor');
const PatientModel = require('../model/Patient'); 

const checkLogin = async (req, res) => {
    const { username, password } = req.body;

    try {
        let userType = null;
        let user = await Admin.findOne({ username });

        if (user) {
            userType = 'Admin';
        } else {
            user = await Doctor.findOne({ username });
            if (user) {
                userType = 'Doctor';
            } else {
                user = await PatientModel.findOne({ username });
                if (user) {
                    userType = 'Patient';
                }
            }
        }

        if (user) {
            if (password === user.password) { 
                res.status(200).json({ message: 'Login successful', userType: userType });
            } else {
                res.status(401).json({ message: 'Invalid credentials' });
            }
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = checkLogin;