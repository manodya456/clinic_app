const Prescription = require("../models/Prescription");

// CREATE Prescription
exports.createPrescription = async (req, res) => {
  try {
    const { appointment, medicines, notes } = req.body;

    const prescription = await Prescription.create({
      patient: req.user.id,
      doctor: req.user.id,
      appointment,
      medicines,
      notes
    });

    res.status(201).json(prescription);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET My Prescriptions (Patient)
exports.getMyPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user.id })
      .populate("doctor", "name email");

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL (Pharmacist / Admin)
exports.getAllPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate("patient", "name email")
      .populate("doctor", "name email");

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};