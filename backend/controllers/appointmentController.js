const Appointment = require("../models/Appointment");
const Schedule = require("../models/Schedule");

// CREATE
exports.createAppointment = async (req, res) => {
  try {
    const { doctor, scheduleId, date } = req.body;

    const schedule = await Schedule.findById(scheduleId);

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    if (schedule.doctor.toString() !== doctor) {
      return res.status(400).json({ message: "Invalid doctor" });
    }

    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor,
      schedule: scheduleId,
      date,
      consultationFee: schedule.consultationFee
    });

    res.status(201).json(appointment);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 ADD THIS
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user.id })
      .populate("doctor", "name email");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 ADD THIS
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name email")
      .populate("doctor", "name email");

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 ADD THIS
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 ADD THIS
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};