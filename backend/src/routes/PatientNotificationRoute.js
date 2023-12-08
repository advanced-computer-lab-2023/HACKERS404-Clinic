// PatientNotificationRoute.js

const express = require('express');
const router = express.Router();
const PatientNotification = require('../model/PatientNotification'); // Adjust the path as necessary

router.get('/getNotifications/:patientID', async (req, res) => {
    try {
        const { patientID } = req.params;
        const notifications = await PatientNotification.find({ patientID: patientID }).sort({ date: -1 });
        res.json({ notifications });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
router.delete('/dismissAllNotifications/:patientID', async (req, res) => {
    try {
        const { patientID } = req.params;
        await PatientNotification.deleteMany({ patientID: patientID });
        res.status(200).json({ message: 'All notifications dismissed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});



module.exports = router;
