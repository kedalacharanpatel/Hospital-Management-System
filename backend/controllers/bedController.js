import Bed from '../models/Bed.js';
import Patient from '../models/Patient.js';

export const createBed = async (req, res) => {
  try {
    const { bedNumber, ward, floor, features } = req.body;

    const existingBed = await Bed.findOne({ bedNumber });
    if (existingBed) {
      return res.status(409).json({ message: 'Bed already exists' });
    }

    const newBed = new Bed({
      bedNumber,
      ward,
      floor,
      features: features || [],
    });

    await newBed.save();
    res.status(201).json({
      message: 'Bed created successfully',
      bed: newBed,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllBeds = async (req, res) => {
  try {
    const beds = await Bed.find().populate('assignedPatient', 'name email phone');
    res.json(beds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBedById = async (req, res) => {
  try {
    const bed = await Bed.findById(req.params.id).populate('assignedPatient');
    if (!bed) {
      return res.status(404).json({ message: 'Bed not found' });
    }
    res.json(bed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const assignBedToPatient = async (req, res) => {
  try {
    const { patientId } = req.body;
    const bedId = req.params.id;

    const bed = await Bed.findById(bedId);
    if (!bed) {
      return res.status(404).json({ message: 'Bed not found' });
    }

    if (bed.isOccupied) {
      return res.status(400).json({ message: 'Bed is already occupied' });
    }

    // Update bed
    bed.assignedPatient = patientId;
    bed.isOccupied = true;
    bed.bedCondition = 'Occupied';
    await bed.save();

    // Update patient
    await Patient.findByIdAndUpdate(patientId, {
      assignedBed: bedId,
      isAdmitted: true,
      admissionDate: new Date(),
    });

    res.json({
      message: 'Bed assigned successfully',
      bed,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const releaseBed = async (req, res) => {
  try {
    const bedId = req.params.id;

    const bed = await Bed.findById(bedId);
    if (!bed) {
      return res.status(404).json({ message: 'Bed not found' });
    }

    const patientId = bed.assignedPatient;

    // Update bed
    bed.assignedPatient = null;
    bed.isOccupied = false;
    bed.bedCondition = 'Available';
    await bed.save();

    // Update patient
    if (patientId) {
      await Patient.findByIdAndUpdate(patientId, {
        assignedBed: null,
        isAdmitted: false,
        dischargeDate: new Date(),
      });
    }

    res.json({
      message: 'Bed released successfully',
      bed,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAvailableBeds = async (req, res) => {
  try {
    const beds = await Bed.find({ isOccupied: false, bedCondition: 'Available' });
    res.json(beds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBedsByWard = async (req, res) => {
  try {
    const { ward } = req.params;
    const beds = await Bed.find({ ward }).populate('assignedPatient', 'name email phone');
    res.json(beds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBedStats = async (req, res) => {
  try {
    const totalBeds = await Bed.countDocuments();
    const occupiedBeds = await Bed.countDocuments({ isOccupied: true });
    const availableBeds = await Bed.countDocuments({ isOccupied: false });

    res.json({
      total: totalBeds,
      occupied: occupiedBeds,
      available: availableBeds,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
