const Admin = require('../model/Admin');
const Doctor = require('../model/Doctor');
const PatientModel = require('../model/Patient');
const UserModel = require('../model/User');
const bcrypt = require('bcrypt');
const checkLogin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await UserModel.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let specificUser = null;
    let id2;

    switch (user.userType) {
      case 'Admin':
        specificUser = await Admin.findOne({ userData: user._id });
        id2= specificUser._id;
        break;
      case 'Patient':
        specificUser = await PatientModel.findOne({ userData: user._id });
        id2= specificUser._id;
        break;
      case 'Doctor':
        specificUser = await Doctor.findOne({ userData: user._id });
        id2= specificUser._id;
        if (specificUser && specificUser.status === 'pending') {
          return res.status(401).json({ message: 'Your application to join the platform is pending' });
        } else if (specificUser && specificUser.status === 'rejected') {
          return res.status(401).json({ message: 'Your application to join the platform has been rejected' });
        }
        break;
      default:
        break;
    }

    if (specificUser && (await bcrypt.compare(password, user.password))) {
      req.session.user = { id: user._id, userType: user.userType, id2: id2};
      res.status(200).json({ message: 'Login successful', userType: user.userType, ID: user._id, id2: id2 });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = checkLogin;
