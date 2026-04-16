# Database Schema & Models

## User Model
```javascript
{
  _id: ObjectId,
  name: string (required),
  email: string (required, unique),
  password: string (hashed, required),
  role: enum['admin', 'receptionist', 'doctor'] (default: 'receptionist'),
  specialization: ObjectId (ref: DoctorCategory, for doctors only),
  phone: string,
  address: string,
  isActive: boolean (default: true),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## Patient Model
```javascript
{
  _id: ObjectId,
  name: string (required),
  email: string,
  phone: string (required),
  age: number,
  gender: enum['Male', 'Female', 'Other'],
  bloodGroup: string,
  address: string,
  medicalHistory: [string],
  allergies: [string],
  assignedDoctor: ObjectId (ref: User),
  assignedBed: ObjectId (ref: Bed),
  admissionDate: date,
  admissionTime: string,
  dischargeDate: date,
  dischargeTime: string,
  expectedDischargeTime: string,
  isAdmitted: boolean (default: false),
  condition: {
    severity: enum['Low', 'Medium', 'High', 'Critical'] (default: 'Low'),
    treatmentStatus: enum['Under Treatment', 'Improving', 'Stable', 'Critical', 'Discharged'] (default: 'Stable'),
    notes: string,
    lastUpdated: date
  },
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## Appointment Model
```javascript
{
  _id: ObjectId,
  patient: ObjectId (ref: Patient, required),
  doctor: ObjectId (ref: User, required),
  doctorCategory: ObjectId (ref: DoctorCategory, required),
  appointmentDate: date (required),
  timeSlot: string (required, e.g., "09:00 AM"),
  status: enum['Scheduled', 'Completed', 'Cancelled', 'No-show'] (default: 'Scheduled'),
  reason: string,
  notes: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## Bed Model
```javascript
{
  _id: ObjectId,
  bedNumber: string (required, unique),
  ward: enum['ICU', 'General', 'Cardiac', 'Orthopedic', 'Neurology'] (required),
  floor: number (required),
  isOccupied: boolean (default: false),
  assignedPatient: ObjectId (ref: Patient, default: null),
  bedCondition: enum['Available', 'Occupied', 'Maintenance', 'Reserved'] (default: 'Available'),
  features: [string] (e.g., ['AC', 'Oxygen', 'Monitor']),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## DoctorCategory Model
```javascript
{
  _id: ObjectId,
  name: string (required, unique),
  description: string,
  doctors: [ObjectId] (ref: User),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## Relationships

```
User (Doctor) ---> DoctorCategory
                         ↓
                    Appointment
                         ↑
                    Patient <----> Bed
                         ↑
                      User (Assigned Doctor)
```

## Indexes (Recommended)

- User: `email` (unique), `role`, `isActive`
- Patient: `phone`, `isAdmitted`, `assignedDoctor`
- Appointment: `appointmentDate`, `status`, `patient`, `doctor`
- Bed: `bedNumber` (unique), `ward`, `isOccupied`
- DoctorCategory: `name` (unique)

## Query Examples

### Get all patients with their doctors and beds
```javascript
Patient.find()
  .populate('assignedDoctor', 'name email')
  .populate('assignedBed', 'bedNumber ward')
```

### Get upcoming appointments with full details
```javascript
Appointment.find({
  appointmentDate: { $gte: new Date() },
  status: 'Scheduled'
})
  .populate('patient', 'name email phone')
  .populate('doctor', 'name email')
  .populate('doctorCategory', 'name')
  .sort({ appointmentDate: 1 })
```

### Get doctors by category
```javascript
DoctorCategory.findById(categoryId)
  .populate('doctors', 'name email phone')
```

### Get available beds by ward
```javascript
Bed.find({
  ward: 'ICU',
  isOccupied: false,
  bedCondition: 'Available'
})
```

## Data Validation Rules

### Patient
- Name, phone required
- Valid age range: 0-150
- Blood group must be valid (O+, O-, A+, A-, B+, B-, AB+, AB-)

### Appointment
- Date must be in future
- Time slot must follow 12-hour format with AM/PM
- Patient and doctor required

### Bed
- Bed number must be unique
- Floor must be positive integer
- Valid wards: ICU, General, Cardiac, Orthopedic, Neurology

### User
- Email must be valid format
- Password minimum 6 characters
- Role must be valid: admin, receptionist, doctor
