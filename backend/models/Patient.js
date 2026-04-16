import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true,
    },
    email: String,
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    age: Number,
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
    },
    bloodGroup: String,
    address: String,
    medicalHistory: [String],
    allergies: [String],
    assignedDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    assignedBed: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bed',
    },
    admissionDate: Date,
    admissionTime: String,
    dischargeDate: Date,
    dischargeTime: String,
    expectedDischargeTime: String,
    expectedDischargeDate: Date,
    predictedDischargeDate: Date,
    isAdmitted: {
      type: Boolean,
      default: false,
    },
    condition: {
      severity: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Low',
      },
      treatmentStatus: {
        type: String,
        enum: ['Under Treatment', 'Improving', 'Stable', 'Critical', 'Discharged'],
        default: 'Stable',
      },
      notes: String,
      lastUpdated: {
        type: Date,
        default: Date.now,
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Patient', patientSchema);
