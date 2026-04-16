import DoctorCategory from '../models/DoctorCategory.js';
import User from '../models/User.js';

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const existingCategory = await DoctorCategory.findOne({ name });
    if (existingCategory) {
      return res.status(409).json({ message: 'Category already exists' });
    }

    const newCategory = new DoctorCategory({
      name,
      description,
    });

    await newCategory.save();
    res.status(201).json({
      message: 'Doctor category created successfully',
      category: newCategory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await DoctorCategory.find().populate('doctors', 'name email');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await DoctorCategory.findById(req.params.id).populate('doctors', 'name email phone');
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const assignDoctorToCategory = async (req, res) => {
  try {
    const { doctorId } = req.body;
    const categoryId = req.params.id;

    const category = await DoctorCategory.findById(categoryId);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== 'doctor') {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    if (!category.doctors.includes(doctorId)) {
      category.doctors.push(doctorId);
      await category.save();

      // Update doctor's specialization
      await User.findByIdAndUpdate(doctorId, { specialization: categoryId });
    }

    res.json({
      message: 'Doctor assigned to category successfully',
      category: await DoctorCategory.findById(categoryId).populate('doctors', 'name email'),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDoctorsByCategory = async (req, res) => {
  try {
    const category = await DoctorCategory.findById(req.params.id).populate('doctors', 'name email phone');
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category.doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
