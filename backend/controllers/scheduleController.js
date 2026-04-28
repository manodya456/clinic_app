const Schedule = require("../models/Schedule");

// CREATE schedule (Doctor)
exports.createSchedule = async (req, res) => {
  try {
    const { day, startTime, endTime } = req.body;

    const schedule = await Schedule.create({
      doctor: req.user.id,
      day,
      startTime,
      endTime
    });

    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET my schedule (Doctor)
exports.getMySchedule = async (req, res) => {
  try {
    const schedules = await Schedule.find({ doctor: req.user.id });
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET doctor schedule (Patient)
exports.getDoctorSchedule = async (req, res) => {
  try {
    const schedules = await Schedule.find({ doctor: req.params.doctorId });
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};