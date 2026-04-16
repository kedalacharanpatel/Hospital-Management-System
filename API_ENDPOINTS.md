# API Endpoints Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication Headers
All endpoints (except signup/login) require:
```
Authorization: Bearer {JWT_TOKEN}
```

---

## 🔐 Authentication Routes

### POST /auth/signup
Register a new user

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "admin|receptionist|doctor"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "token": "JWT_TOKEN",
  "user": {
    "_id": "user_id",
    "name": "string",
    "email": "string",
    "role": "string"
  }
}
```

---

### POST /auth/login
Login user

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "JWT_TOKEN",
  "user": {
    "_id": "user_id",
    "name": "string",
    "email": "string",
    "role": "string"
  }
}
```

---

### GET /auth/profile
Get current user profile

**Response (200):**
```json
{
  "_id": "user_id",
  "name": "string",
  "email": "string",
  "role": "string",
  "specialization": {
    "_id": "category_id",
    "name": "string"
  }
}
```

---

## 👥 Patient Routes

### GET /patients
Get all patients

**Query Parameters:**
- `?isAdmitted=true` - Filter admitted patients

**Response (200):**
```json
[
  {
    "_id": "patient_id",
    "name": "string",
    "email": "string",
    "phone": "string",
    "age": "number",
    "gender": "string",
    "bloodGroup": "string",
    "address": "string",
    "isAdmitted": "boolean",
    "condition": {
      "severity": "string",
      "treatmentStatus": "string",
      "notes": "string"
    },
    "assignedDoctor": { "name": "string", "email": "string" },
    "assignedBed": { "bedNumber": "string", "ward": "string" }
  }
]
```

---

### POST /patients
Add new patient (Receptionist, Admin only)

**Request Body:**
```json
{
  "name": "string (required)",
  "email": "string",
  "phone": "string (required)",
  "age": "number",
  "gender": "Male|Female|Other",
  "bloodGroup": "string",
  "address": "string",
  "medicalHistory": ["string"],
  "allergies": ["string"]
}
```

**Response (201):**
```json
{
  "message": "Patient added successfully",
  "patient": { /* patient object */ }
}
```

---

### GET /patients/:id
Get patient by ID

**Response (200):**
```json
{
  "_id": "patient_id",
  "name": "string",
  /* full patient object */
}
```

---

### PUT /patients/:id
Update patient (Receptionist, Admin only)

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "age": "number",
  "gender": "string",
  "bloodGroup": "string",
  "address": "string",
  "medicalHistory": ["string"],
  "allergies": ["string"]
}
```

**Response (200):**
```json
{
  "message": "Patient updated successfully",
  "patient": { /* updated patient object */ }
}
```

---

### PUT /patients/:id/condition
Update patient condition (Doctor only)

**Request Body:**
```json
{
  "severity": "Low|Medium|High|Critical",
  "treatmentStatus": "Under Treatment|Improving|Stable|Critical|Discharged",
  "notes": "string"
}
```

**Response (200):**
```json
{
  "message": "Patient condition updated successfully",
  "patient": { /* updated patient object */ }
}
```

---

### PUT /patients/:id/assign-doctor
Assign doctor to patient (Receptionist, Admin only)

**Request Body:**
```json
{
  "doctorId": "doctor_user_id"
}
```

**Response (200):**
```json
{
  "message": "Doctor assigned successfully",
  "patient": { /* updated patient with doctor */ }
}
```

---

### GET /patients/admitted
Get all admitted patients

**Response (200):**
```json
[
  { /* patient objects who are admitted */ }
]
```

---

## 📅 Appointment Routes

### GET /appointments
Get all appointments

**Response (200):**
```json
[
  {
    "_id": "appointment_id",
    "patient": { "name": "string", "email": "string", "phone": "string" },
    "doctor": { "name": "string", "email": "string" },
    "doctorCategory": { "name": "string" },
    "appointmentDate": "ISO_DATE",
    "timeSlot": "string",
    "status": "Scheduled|Completed|Cancelled|No-show",
    "reason": "string"
  }
]
```

---

### POST /appointments
Book appointment

**Request Body:**
```json
{
  "patientId": "patient_id (required)",
  "doctorId": "doctor_id (required)",
  "doctorCategoryId": "category_id (required)",
  "appointmentDate": "ISO_DATE (required)",
  "timeSlot": "HH:MM AM|PM (required)",
  "reason": "string"
}
```

**Response (201):**
```json
{
  "message": "Appointment booked successfully",
  "appointment": { /* appointment object */ }
}
```

---

### GET /appointments/upcoming
Get upcoming appointments

**Response (200):**
```json
[
  { /* future scheduled appointments */ }
]
```

---

### GET /appointments/today
Get today's appointments

**Response (200):**
```json
[
  { /* today's scheduled appointments */ }
]
```

---

### GET /appointments/patient/:patientId
Get appointments by patient

**Response (200):**
```json
[
  { /* patient's appointments */ }
]
```

---

### PUT /appointments/:id/cancel
Cancel appointment

**Response (200):**
```json
{
  "message": "Appointment cancelled successfully",
  "appointment": { /* updated appointment with status: Cancelled */ }
}
```

---

## 🛏️ Bed Routes

### GET /beds
Get all beds

**Response (200):**
```json
[
  {
    "_id": "bed_id",
    "bedNumber": "string",
    "ward": "ICU|General|Cardiac|Orthopedic|Neurology",
    "floor": "number",
    "isOccupied": "boolean",
    "bedCondition": "Available|Occupied|Maintenance|Reserved",
    "features": ["string"],
    "assignedPatient": { "name": "string", "email": "string", "phone": "string" }
  }
]
```

---

### POST /beds
Create bed (Admin only)

**Request Body:**
```json
{
  "bedNumber": "string (required, unique)",
  "ward": "ICU|General|Cardiac|Orthopedic|Neurology (required)",
  "floor": "number (required)",
  "features": ["string"]
}
```

**Response (201):**
```json
{
  "message": "Bed created successfully",
  "bed": { /* bed object */ }
}
```

---

### GET /beds/stats
Get bed statistics

**Response (200):**
```json
{
  "total": "number",
  "occupied": "number",
  "available": "number"
}
```

---

### GET /beds/available
Get available beds

**Response (200):**
```json
[
  { /* available beds */ }
]
```

---

### GET /beds/ward/:ward
Get beds by ward

**Response (200):**
```json
[
  { /* beds in specified ward */ }
]
```

---

### PUT /beds/:id/assign
Assign bed to patient (Receptionist, Admin only)

**Request Body:**
```json
{
  "patientId": "patient_id (required)"
}
```

**Response (200):**
```json
{
  "message": "Bed assigned successfully",
  "bed": { /* updated bed */ }
}
```

---

### PUT /beds/:id/release
Release bed (Receptionist, Admin only)

**Response (200):**
```json
{
  "message": "Bed released successfully",
  "bed": { /* updated bed */ }
}
```

---

## 🏥 Doctor Category Routes

### GET /doctor-categories
Get all categories

**Response (200):**
```json
[
  {
    "_id": "category_id",
    "name": "string",
    "description": "string",
    "doctors": [
      { "_id": "doctor_id", "name": "string", "email": "string" }
    ]
  }
]
```

---

### POST /doctor-categories
Create category (Admin only)

**Request Body:**
```json
{
  "name": "string (required, unique)",
  "description": "string"
}
```

**Response (201):**
```json
{
  "message": "Doctor category created successfully",
  "category": { /* category object */ }
}
```

---

### GET /doctor-categories/:id
Get category by ID

**Response (200):**
```json
{
  "_id": "category_id",
  "name": "string",
  "description": "string",
  "doctors": [ /* doctors array */ ]
}
```

---

### GET /doctor-categories/:id/doctors
Get doctors by category

**Response (200):**
```json
[
  { "_id": "doctor_id", "name": "string", "email": "string", "phone": "string" }
]
```

---

### POST /doctor-categories/:id/assign-doctor
Assign doctor to category (Admin only)

**Request Body:**
```json
{
  "doctorId": "doctor_id (required)"
}
```

**Response (200):**
```json
{
  "message": "Doctor assigned to category successfully",
  "category": { /* updated category with doctors */ }
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Duplicate resource |
| 500 | Internal Server Error |

---

## Error Response Format

```json
{
  "message": "Error description"
}
```

---

## Example CURLs

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "doctor@hospital.com",
    "password": "password123"
  }'
```

### Add Patient
```bash
curl -X POST http://localhost:5000/api/patients \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "phone": "+1-555-1234",
    "age": 45,
    "gender": "Male",
    "bloodGroup": "O+",
    "medicalHistory": ["Hypertension"],
    "allergies": ["Penicillin"]
  }'
```

### Get Bed Stats
```bash
curl -X GET http://localhost:5000/api/beds/stats \
  -H "Authorization: Bearer YOUR_TOKEN"
```
