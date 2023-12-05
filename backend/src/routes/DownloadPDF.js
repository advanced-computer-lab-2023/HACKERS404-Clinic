const express = require('express');
const pdfMake = require('pdfmake/build/pdfmake');
const pdfFonts = require('pdfmake/build/vfs_fonts');
const PrescriptionModel = require('../model/Prescription'); // Path to your Prescription model
const PatientModel = require('../model/Patient'); // Path to your Patient model
const DoctorModel = require('../model/Doctor'); // Path to your Doctor model
pdfMake.vfs = pdfFonts.pdfMake.vfs;

const generatePrescriptionPDF = async(req, res) => {
    try{
        const {prescriptionID} = req.params;
        const selectedPrescription = await PrescriptionModel.findById(prescriptionID);
        
        // Check if the prescription exists
        if (!selectedPrescription) {
            console.log(`No prescription found with id: ${prescriptionID}`);
            return res.status(404).send(`No prescription found with id: ${prescriptionID}`);
        }

        const patientName = (await PatientModel.findById(selectedPrescription.patientID)).name;
        const doctorName = (await DoctorModel.findById(selectedPrescription.doctorID)).name;
        const hospitalName = "Your Hospital Name"; // Replace with actual hospital name
        const hospitalLocation = "Your Hospital Location"; // Replace with actual hospital location

        const prescriptionData = {
            content: [
                { text: 'Prescription', style: 'header' },
                { text: 'Patient Name:', bold: true, style: 'subheader' },
                { text: patientName, style: 'body' },
                { text: 'Doctor Name:', bold: true, style: 'subheader' },
                { text: doctorName, style: 'body' },
                { text: `Date: ${selectedPrescription.date}`, bold: true },
                { text: 'Diagnosis:', bold: true, style: 'subheader' },
                { text: selectedPrescription.diagnosis, style: 'body' },
                { text: 'Medication:', bold: true, style: 'subheader' },
                ...selectedPrescription.medication.map((med, index) => {
                    return { text: `Medication ${index + 1}: ${med.medicine}, Dosage: ${med.dosage}`, style: 'body' };
                }),
                { text: 'Filled:', bold: true, style: 'subheader' },
                { text: (selectedPrescription.filled) ? "Yes" : "No", style: 'body' },
            ],
            styles: {
                header: {
                    fontSize: 18,
                    bold: true,
                    margin: [0, 0, 0, 10]
                },
                subheader: {
                    fontSize: 12,
                    bold: true,
                    margin: [0, 5, 0, 5]
                },
                body: {
                    fontSize: 12,
                    margin: [0, 5, 0, 5]
                }
            }
        };

        const pdfDoc = pdfMake.createPdf(prescriptionData);
        pdfDoc.getBase64((base64) => {
            res.writeHead(200, 
            {
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment;filename="prescription.pdf"'
            });

            const download = Buffer.from(base64.toString(), 'base64');
            res.end(download);
        });
    } catch(error){
        console.error('Error generating PDF:', error);
        res.status(400).send(error);
    }
};

module.exports = generatePrescriptionPDF;