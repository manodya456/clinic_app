const EMR = require("../models/EMR");

// CREATE EMR
exports.createEMR = async (req, res) => {
  try {
    const { appointment, diagnosis, symptoms, treatment, notes } = req.body;

    const emr = await EMR.create({
      patient: req.user.id,
      doctor: req.user.id,
      appointment,
      diagnosis,
      symptoms,
      treatment,
      notes
    });

    res.status(201).json(emr);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET EMR for a patient
exports.getPatientEMR = async (req, res) => {
  try {
    const records = await EMR.find({ patient: req.params.patientId })
      .populate("doctor", "name email");

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET all EMRs (Admin)
exports.getAllEMR = async (req, res) => {
  try {
    const records = await EMR.find()
      .populate("patient", "name email")
      .populate("doctor", "name email");

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};