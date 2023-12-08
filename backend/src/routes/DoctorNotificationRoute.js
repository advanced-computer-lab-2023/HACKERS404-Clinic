const express = require('express');
const router = express.Router();
const DoctorNotification = require('../model/DoctorNotification'); 

router.get('/getNotifications/:doctorID', async (req, res) => {
    try {
        const { doctorID } = req.params;
        const notifications = await DoctorNotification.find({ doctorID: doctorID }).sort({ date: -1 });
        res.json({ notifications });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
router.delete('/dismissAllNotifications/:doctorID', async (req, res) => {
    try {
        const { doctorID } = req.params;
        await DoctorNotification.deleteMany({ doctorID: doctorID });
        res.status(200).json({ message: 'All notifications dismissed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


module.exports = router;
