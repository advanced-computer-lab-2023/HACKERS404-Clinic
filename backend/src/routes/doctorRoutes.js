const express = require('express');
const router = express.Router();
const Doctor = require("../model/Doctor"); 
const multer = require('multer');
const {createDoctor} = require('./DoctorController');  
const path = require('path');

const uploadsPath = path.join(__dirname, '..', '..', 'uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsPath);
  },
  filename: (req, file, cb) => {
    cb(null, new Date().toISOString().replace(/:/g, '-') + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.post('/register', 
     (req, res, next) => {
      console.log('req.body:', req.body);
      console.log('req.files:', req.files);
      next();}
      ,upload.fields([
        { name: 'idDocument', maxCount: 1 },
        { name: 'medicalLicense', maxCount: 1 },
        { name: 'medicalDegree', maxCount: 1 }
    ]),
  
    async (req, res) => {
        try {
            if (!req.files) {
                return res.status(400).json({ error: 'No files uploaded' });
            }

            if (!req.files.idDocument || !req.files.medicalLicense || !req.files.medicalDegree) {
                return res.status(400).json({ error: 'Missing required documents' });
            }
            console.log('Request Body:', req.body);
            console.log('Files:', req.files);
            
            await createDoctor(req, res);
        } catch (error) {
            console.error("Error:", error.message);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
);

module.exports = router;
