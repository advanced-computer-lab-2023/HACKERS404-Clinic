const Admin = require('../model/Admin');
const Doctor = require('../model/Doctor');
const PatientModel = require('../model/Patient'); 
const UserModel = require('../model/User');

const checkLogin = async (req, res) => {
    const { username, password } = req.body;

    try {
        let userType = null;
        let user = await Admin.findOne({ username });

        if (user) {
            userType = 'Admin';
        } else {
            user = await UserModel.findOne({username});
            userType = user.userType;
        }

        if (user) {
            var id;
            if(userType === "Patient"){
                const patient = await PatientModel.findOne({userData: user._id});
                id = patient._id;
            }else if(userType === "Doctor"){
                const doctor = await Doctor.findOne({userData: user._id});
                id = doctor._id;
            }

            console.log(id);
            if (password === user.password) { 
                res.status(200).json({ message: 'Login successful', userType: userType, ID: id });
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