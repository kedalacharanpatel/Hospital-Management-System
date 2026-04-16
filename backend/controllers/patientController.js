import Patient from '../models/Patient.js';

export const addPatient = async (req, res) => {
  try {
    const { name, email, phone, age, gender, bloodGroup, address, medicalHistory, allergies, admissionDate, admissionTime, dischargeDate, dischargeTime, expectedDischargeDate, expectedDischargeTime, predictedDischargeDate } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: 'Name and phone are required' });
    }

    const newPatient = new Patient({
      name,
      email,
      phone,
      age,
      gender,
      bloodGroup,
      address,
      medicalHistory: medicalHistory || [],
      allergies: allergies || [],
      admissionDate,
      admissionTime,
      dischargeDate,
      dischargeTime,
      expectedDischargeDate,
      expectedDischargeTime,
      predictedDischargeDate,
    });

    await newPatient.save();
    res.status(201).json({
      message: 'Patient added successfully',
      patient: newPatient,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find()
      .populate('assignedDoctor', 'name email')
      .populate('assignedBed', 'bedNumber ward');
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .populate('assignedDoctor', 'name email')
      .populate('assignedBed', 'bedNumber ward');
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePatient = async (req, res) => {
  try {
    const { name, email, phone, age, gender, bloodGroup, address, medicalHistory, allergies, admissionDate, admissionTime, dischargeDate, dischargeTime, expectedDischargeDate, expectedDischargeTime, predictedDischargeDate } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        phone,
        age,
        gender,
        bloodGroup,
        address,
        medicalHistory,
        allergies,
        admissionDate,
        admissionTime,
        dischargeDate,
        dischargeTime,
        expectedDischargeDate,
        expectedDischargeTime,
        predictedDischargeDate,
      },
      { new: true }
    );

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json({
      message: 'Patient updated successfully',
      patient,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePatientCondition = async (req, res) => {
  try {
    const { severity, treatmentStatus, notes } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      {
        condition: {
          severity,
          treatmentStatus,
          notes,
          lastUpdated: new Date(),
        },
      },
      { new: true }
    );

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json({
      message: 'Patient condition updated successfully',
      patient,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const assignDoctor = async (req, res) => {
  try {
    const { doctorId } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { assignedDoctor: doctorId },
      { new: true }
    ).populate('assignedDoctor', 'name email');

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.json({
      message: 'Doctor assigned successfully',
      patient,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdmittedPatients = async (req, res) => {
  try {
    const patients = await Patient.find({ isAdmitted: true })
      .populate('assignedDoctor', 'name email')
      .populate('assignedBed', 'bedNumber ward');
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
