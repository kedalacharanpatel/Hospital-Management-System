import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Patient from './models/Patient.js';
import DoctorCategory from './models/DoctorCategory.js';
import Bed from './models/Bed.js';
import Appointment from './models/Appointment.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Patient.deleteMany({});
    await DoctorCategory.deleteMany({});
    await Bed.deleteMany({});
    await Appointment.deleteMany({});

    console.log('Cleared existing data');

    // Create Admin User
    const admin = new User({
      name: 'Admin',
      email: 'admin@hospital.com',
      password: 'password123',
      role: 'admin',
    });
    await admin.save();
    console.log('✓ Admin user created');

    // Create Receptionist Users
    const receptionist1 = new User({
      name: 'Receptionist',
      email: 'receptionist@hospital.com',
      password: 'password123',
      role: 'receptionist',
      phone: '+1-555-0101',
      address: '123 Medical Plaza, City',
    });
    await receptionist1.save();

    const receptionist2 = new User({
      name: 'Michael Brown',
      email: 'receptionist2@hospital.com',
      password: 'password123',
      role: 'receptionist',
      phone: '+1-555-0102',
    });
    await receptionist2.save();
    console.log('✓ Receptionist users created');

    // Create Doctor Categories
    const categories = await DoctorCategory.create([
      { name: 'Cardiologist', description: 'Heart and cardiovascular specialists' },
      { name: 'Neurologist', description: 'Nervous system specialists' },
      { name: 'General Physician', description: 'General medical practitioners' },
      { name: 'Orthopedic', description: 'Bone and joint specialists' },
    ]);
    console.log('✓ Doctor categories created');

    // Create 30 Doctor Users
    const doctorNames = [
      'Emily Watson', 'James Smith', 'Lisa Anderson', 'Robert Davis', 'Sarah Mitchell',
      'Michael Chen', 'Jennifer Brown', 'David Johnson', 'Amanda White', 'Christopher Lee',
      'Jessica Martinez', 'Daniel Taylor', 'Nicole Garcia', 'Matthew Rodriguez', 'Elizabeth Moore',
      'Andrew Jackson', 'Samantha Harris', 'Joshua Thompson', 'Lauren Thomas', 'Ryan Martin',
      'Victoria Anderson', 'Brandon Wilson', 'Grace Moore', 'Kevin Jackson', 'Megan Jones',
      'Justin Taylor', 'Olivia Williams', 'Derek Davis', 'Sophia Wilson', 'Tyler Miller'
    ];

    const doctors = [];
    const doctorsByCategory = { 0: [], 1: [], 2: [], 3: [] };

    for (let i = 0; i < 30; i++) {
      const categoryIndex = i % 4;
      const doctor = new User({
        name: `Dr. ${doctorNames[i]}`,
        email: `dr.${doctorNames[i].toLowerCase().replace(' ', '.')}${i}@hospital.com`,
        password: 'password123',
        role: 'doctor',
        specialization: categories[categoryIndex]._id,
        phone: `+1-555-${200 + i}`,
      });
      await doctor.save();
      doctors.push(doctor);
      doctorsByCategory[categoryIndex].push(doctor._id);
    }

    // Update categories with all doctors
    categories[0].doctors = doctorsByCategory[0];
    categories[1].doctors = doctorsByCategory[1];
    categories[2].doctors = doctorsByCategory[2];
    categories[3].doctors = doctorsByCategory[3];

    await Promise.all(categories.map((cat) => cat.save()));
    console.log(`✓ ${doctors.length} Doctor users created`);

    // Create Beds (50 beds total)
    const bedData = [
      // ICU beds (10)
      ...Array(10).fill(null).map((_, i) => ({ 
        bedNumber: `ICU-${101 + i}`, 
        ward: 'ICU', 
        floor: 1, 
        features: ['Oxygen', 'Monitor', 'AC'] 
      })),
      // General ward beds (15)
      ...Array(15).fill(null).map((_, i) => ({ 
        bedNumber: `GEN-${201 + i}`, 
        ward: 'General', 
        floor: 2, 
        features: ['AC'] 
      })),
      // Cardiac ward beds (10)
      ...Array(10).fill(null).map((_, i) => ({ 
        bedNumber: `CAR-${301 + i}`, 
        ward: 'Cardiac', 
        floor: 3, 
        features: ['Monitor', 'AC'] 
      })),
      // Orthopedic ward beds (8)
      ...Array(8).fill(null).map((_, i) => ({ 
        bedNumber: `ORT-${401 + i}`, 
        ward: 'Orthopedic', 
        floor: 4, 
        features: ['AC'] 
      })),
      // Neurology ward beds (7)
      ...Array(7).fill(null).map((_, i) => ({ 
        bedNumber: `NEU-${501 + i}`, 
        ward: 'Neurology', 
        floor: 5, 
        features: ['Monitor', 'AC'] 
      })),
    ];

    const beds = await Bed.create(bedData);
    console.log(`✓ ${beds.length} Beds created`);

    // Create 100 Patients
    const firstNames = [
      'John', 'Jane', 'Robert', 'Maria', 'David', 'Jessica', 'Michael', 'Jennifer', 'William', 'Linda',
      'James', 'Rachel', 'Richard', 'Michelle', 'Joseph', 'Lauren', 'Charles', 'Amanda', 'Christopher', 'Deborah',
      'Daniel', 'Stephanie', 'Matthew', 'Catherine', 'Anthony', 'Nancy', 'Mark', 'Kathleen', 'Donald', 'Diane',
      'Steven', 'Lucy', 'Paul', 'Heather', 'Andrew', 'Andrea', 'Joshua', 'Sharon', 'Kenneth', 'Stephanie',
      'Kevin', 'Samantha', 'Brian', 'Victoria', 'George', 'Amber', 'Edward', 'Brittany', 'Ronald', 'Caroline',
      'Timothy', 'Olivia', 'Jason', 'Emma', 'Jeffrey', 'Sophia', 'Ryan', 'Isabella', 'Jacob', 'Mia'
    ];

    const lastNames = [
      'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
      'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
      'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson'
    ];

    const medicalConditions = [
      ['Hypertension', 'Diabetes'],
      ['Asthma', 'Allergies'],
      ['Heart Disease', 'Cholesterol'],
      ['Arthritis'],
      ['Migraine', 'Sleep Apnea'],
      ['Thyroid Disease'],
      ['Anxiety', 'Depression'],
      ['Obesity', 'Diabetes'],
      [],
      ['High Blood Pressure'],
    ];

    const allergies = [
      ['Penicillin'],
      ['Latex'],
      ['Sulfa Drugs'],
      ['Aspirin'],
      [],
      ['Iodine'],
      ['Codeine'],
      ['NSAIDs'],
      ['Peanuts'],
      ['Shellfish'],
    ];

    const bloodGroups = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
    const genders = ['Male', 'Female'];
    const severities = ['Low', 'Medium', 'High'];
    const treatmentStatus = ['Stable', 'Improving', 'Under Treatment'];

    const patients = [];
    for (let i = 0; i < 100; i++) {
      const firstName = firstNames[i % firstNames.length];
      const lastName = lastNames[Math.floor(i / firstNames.length) % lastNames.length];
      const isAdmitted = Math.random() > 0.6; // 40% admitted
      const assignedDoctorIndex = i % doctors.length;
      const bedIndex = isAdmitted ? i % beds.length : null;

      const patient = {
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
        phone: `+1-555-${1000 + i}`,
        age: Math.floor(Math.random() * 60) + 18,
        gender: genders[i % 2],
        bloodGroup: bloodGroups[i % bloodGroups.length],
        address: `${Math.floor(Math.random() * 999) + 1} ${['Oak', 'Maple', 'Pine', 'Cedar', 'Elm'][i % 5]} Street, City`,
        medicalHistory: medicalConditions[i % medicalConditions.length],
        allergies: allergies[i % allergies.length],
        assignedDoctor: doctors[assignedDoctorIndex]._id,
        isAdmitted: isAdmitted,
        condition: {
          severity: severities[Math.floor(Math.random() * severities.length)],
          treatmentStatus: treatmentStatus[Math.floor(Math.random() * treatmentStatus.length)],
          notes: `Patient ${i + 1} - ${['Regular checkup', 'Treatment ongoing', 'Recovery phase', 'Consultation required'][Math.floor(Math.random() * 4)]}`,
        },
      };

      if (isAdmitted && bedIndex !== null) {
        patient.assignedBed = beds[bedIndex]._id;
        patient.admissionDate = new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000);
        patient.admissionTime = `${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
        patient.expectedDischargeTime = `${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
      }

      patients.push(patient);
    }

    const createdPatients = await Patient.create(patients);
    console.log(`✓ ${createdPatients.length} Patients created`);

    // Update beds to mark as occupied
    for (let i = 0; i < createdPatients.length; i++) {
      if (createdPatients[i].isAdmitted && createdPatients[i].assignedBed) {
        const bedIndex = i % beds.length;
        beds[bedIndex].assignedPatient = createdPatients[i]._id;
        beds[bedIndex].isOccupied = true;
        beds[bedIndex].bedCondition = 'Occupied';
        await beds[bedIndex].save();
      }
    }
    console.log('✓ Beds updated with admitted patients');

    // Create Appointments (20 appointments)
    const appointmentReasons = [
      'Routine Checkup',
      'Consultation',
      'Follow-up',
      'Annual Physical',
      'Lab Tests',
      'Medication Review',
      'Treatment Planning',
      'Post-surgery Checkup',
    ];

    const appointments = [];
    for (let i = 0; i < 20; i++) {
      const days = Math.floor(Math.random() * 14) + 1;
      const appointmentDate = new Date();
      appointmentDate.setDate(appointmentDate.getDate() + days);

      const patientIndex = Math.floor(Math.random() * createdPatients.length);
      const doctorIndex = Math.floor(Math.random() * doctors.length);
      const categoryIndex = doctorIndex % 4;

      appointments.push({
        patient: createdPatients[patientIndex]._id,
        doctor: doctors[doctorIndex]._id,
        doctorCategory: categories[categoryIndex]._id,
        appointmentDate: appointmentDate,
        timeSlot: `${String(Math.floor(Math.random() * 12) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')} ${Math.random() > 0.5 ? 'AM' : 'PM'}`,
        status: 'Scheduled',
        reason: appointmentReasons[Math.floor(Math.random() * appointmentReasons.length)],
      });
    }

    await Appointment.create(appointments);
    console.log(`✓ ${appointments.length} Appointments created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSummary:');
    console.log(`✓ 1 Admin user`);
    console.log(`✓ 2 Receptionist users`);
    console.log(`✓ 30 Doctors across 4 specializations`);
    console.log(`✓ 100 Patients (60% outpatient, 40% admitted)`);
    console.log(`✓ 50 Hospital beds`);
    console.log(`✓ 20 Appointments scheduled`);
    console.log('\nYou can now login with:');
    console.log('Admin: admin@hospital.com / password123');
    console.log('Receptionist: receptionist@hospital.com / password123');
    console.log(`Doctor: ${`Dr. ${doctorNames[0].toLowerCase()}0`.replace(' ', '.')}@hospital.com / password123`);
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    mongoose.connection.close();
  }
};

connectDB().then(() => seedData());
