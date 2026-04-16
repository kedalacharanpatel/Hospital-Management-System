import Appointment from '../models/Appointment.js';

export const bookAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, doctorCategoryId, appointmentDate, timeSlot, reason } = req.body;

    if (!patientId || !doctorId || !doctorCategoryId || !appointmentDate || !timeSlot) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newAppointment = new Appointment({
      patient: patientId,
      doctor: doctorId,
      doctorCategory: doctorCategoryId,
      appointmentDate,
      timeSlot,
      reason,
    });

    await newAppointment.save();
    await newAppointment.populate('patient doctor doctorCategory');

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment: newAppointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAppointmentsByPatient = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.params.patientId })
      .populate('doctor', 'name email')
      .populate('doctorCategory', 'name')
      .sort({ appointmentDate: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUpcomingAppointments = async (req, res) => {
  try {
    const today = new Date();
    const appointments = await Appointment.find({
      appointmentDate: { $gte: today },
      status: 'Scheduled',
    })
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email')
      .populate('doctorCategory', 'name')
      .sort({ appointmentDate: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTodayAppointments = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointments = await Appointment.find({
      appointmentDate: { $gte: today, $lt: tomorrow },
      status: 'Scheduled',
    })
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email')
      .populate('doctorCategory', 'name')
      .sort({ timeSlot: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: 'Cancelled' },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.json({
      message: 'Appointment cancelled successfully',
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patient', 'name email phone')
      .populate('doctor', 'name email')
      .populate('doctorCategory', 'name')
      .sort({ appointmentDate: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
