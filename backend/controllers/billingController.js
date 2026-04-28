const Billing = require("../models/Billing");
const Appointment = require("../models/Appointment");
const Prescription = require("../models/Prescription");

exports.generateBill = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    const prescription = await Prescription.findOne({
      appointment: appointmentId
    });

    let medicationTotal = 0;

    if (prescription) {
      medicationTotal = prescription.medicines.reduce(
        (sum, med) => sum + (med.price || 0),
        0
      );
    }

    const totalAmount = appointment.consultationFee + medicationTotal;

    const bill = await Billing.create({
      patient: appointment.patient,
      appointment: appointmentId,
      consultationFee: appointment.consultationFee,
      medicationTotal,
      totalAmount
    });

    res.status(201).json(bill);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET MY BILLS (Patient)
exports.getMyBills = async (req, res) => {
  try {
    const bills = await Billing.find({ patient: req.user.id });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL (Admin)
exports.getAllBills = async (req, res) => {
  try {
    const bills = await Billing.find()
      .populate("patient", "name email");

    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PAYMENT STATUS
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const bill = await Billing.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(bill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};