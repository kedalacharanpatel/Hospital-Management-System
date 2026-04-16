import mongoose from 'mongoose';

const bedSchema = new mongoose.Schema(
  {
    bedNumber: {
      type: String,
      required: [true, 'Bed number is required'],
      unique: true,
    },
    ward: {
      type: String,
      required: [true, 'Ward is required'],
      enum: ['ICU', 'General', 'Cardiac', 'Orthopedic', 'Neurology'],
    },
    floor: {
      type: Number,
      required: [true, 'Floor is required'],
    },
    isOccupied: {
      type: Boolean,
      default: false,
    },
    assignedPatient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      default: null,
    },
    bedCondition: {
      type: String,
      enum: ['Available', 'Occupied', 'Maintenance', 'Reserved'],
      default: 'Available',
    },
    features: [String], // e.g., ['AC', 'Oxygen', 'Monitor']
  },
  { timestamps: true }
);

export default mongoose.model('Bed', bedSchema);
