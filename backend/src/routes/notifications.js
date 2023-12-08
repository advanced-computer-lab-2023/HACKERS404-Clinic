const appointment = require('../model/Appointment'); // Adjust the path as necessary
router.get('/patient/getNotifications/:appointmentID', async (req, res) => {
    try {
        const { appointmentID } = req.params;
        const appointment = await Appointment.findById(appointmentID).populate('patientID');

        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        const patientName = appointment.patientID.name; 
        let notificationMessage = '';
        switch (appointment.status) {
            case "Cancelled":
                notificationMessage = `${patientName} has cancelled the appointment scheduled for ${appointment.date.toDateString()}.`;
                break;
            case "Postponed":
                notificationMessage = `${patientName} has postponed the appointment scheduled for ${appointment.date.toDateString()}.`;
                break;
            // Add cases for other statuses as needed
            default:
                notificationMessage = `Appointment status: ${appointment.status}.`;
        }

        const notification = {
            appointmentID: appointment._id,
            message: notificationMessage
        };

        res.json({ notification });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
