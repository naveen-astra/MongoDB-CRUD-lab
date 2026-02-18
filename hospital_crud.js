// start fresh — switch to our hospital database
use("hospitalDB");

// drop old data so we always start clean when re-running
db.patients.drop();
db.doctors.drop();

// add 10 patients with different diseases
db.patients.insertMany([
  { patient_id: 501, name: "Arjun Sharma",  age: 45, disease: "Diabetes",     contact: "9876543210" },
  { patient_id: 502, name: "Priya Nair",    age: 62, disease: "Hypertension", contact: "9123456780" },
  { patient_id: 503, name: "Ravi Kumar",    age: 38, disease: "Asthma",       contact: "9234567891" },
  { patient_id: 504, name: "Sunita Patel",  age: 55, disease: "Diabetes",     contact: "9345678902" },
  { patient_id: 505, name: "Mohan Das",     age: 70, disease: "Arthritis",    contact: "9456789013" },
  { patient_id: 506, name: "Kavitha Reddy", age: 29, disease: "Migraine",     contact: "9567890124" },
  { patient_id: 507, name: "Suresh Menon",  age: 47, disease: "Typhoid",      contact: "9678901235" },
  { patient_id: 508, name: "Anjali Gupta",  age: 33, disease: "Dengue",       contact: "9789012346" },
  { patient_id: 509, name: "Vikram Singh",  age: 58, disease: "Diabetes",     contact: "9890123457" },
  { patient_id: 510, name: "Meena Iyer",    age: 41, disease: "Thyroid",      contact: "9901234568" }
]);
print("Inserted 10 patient records.");

// add 6 doctors from different specializations
db.doctors.insertMany([
  { doctor_id: 101, name: "Dr. Anil Kapoor",  specialization: "Cardiology",       experience: 15 },
  { doctor_id: 102, name: "Dr. Sneha Verma",  specialization: "Endocrinology",    experience: 7  },
  { doctor_id: 103, name: "Dr. Ramesh Babu",  specialization: "Pulmonology",      experience: 10 },
  { doctor_id: 104, name: "Dr. Divya Menon",  specialization: "Neurology",        experience: 2  },
  { doctor_id: 105, name: "Dr. Kiran Joshi",  specialization: "Orthopedics",      experience: 12 },
  { doctor_id: 106, name: "Dr. Pooja Tiwari", specialization: "General Medicine", experience: 5  }
]);
print("Inserted 6 doctor records.");


// find all patients who have Diabetes
print("\n--- 2.1  Patients with Diabetes ---");
db.patients.find({ disease: "Diabetes" }).forEach(printjson);

// look up a specific patient by their ID
print("\n--- 2.2  Patient with patient_id 503 ---");
db.patients.find({ patient_id: 503 }).forEach(printjson);

// everyone above 50 — senior patients
print("\n--- 2.3  Patients older than 50 years ---");
db.patients.find({ age: { $gt: 50 } }).forEach(printjson);

// experienced doctors only — more than 8 years
print("\n--- 2.4  Doctors with more than 8 years of experience ---");
db.doctors.find({ experience: { $gt: 8 } }).forEach(printjson);

// show only name and disease, hide everything else
print("\n--- 2.5  Name and disease of all patients ---");
db.patients.find({}, { _id: 0, name: 1, disease: 1 }).forEach(printjson);


// patient 501 changed their number, update it
db.patients.updateOne(
  { patient_id: 501 },
  { $set: { contact: "9998887777" } }
);
print("\n3.1  Updated contact of patient_id 501.");

// mark everyone as currently under treatment
db.patients.updateMany(
  {},
  { $set: { status: "under-treatment" } },
  { upsert: false }
);
print("3.2  Added status: under-treatment to all patients.");

// upsert example — if patient 999 doesn't exist, it gets created
db.patients.updateOne(
  { patient_id: 999 },
  { $set: { patient_id: 999, name: "Test Upsert", age: 30,
            disease: "None", contact: "0000000000", status: "under-treatment" } },
  { upsert: true }
);
print("3.2  Upsert: patient_id 999 was inserted because it didn't exist.");

// all doctors just completed another 2 years — increment their experience
db.doctors.updateMany(
  {},
  { $inc: { experience: 2 } }
);
print("3.3  Increased experience of all doctors by 2 years.");

// patient 505's diagnosis was updated after re-examination
db.patients.updateOne(
  { patient_id: 505 },
  { $set: { disease: "Hypertension" } }
);
print("3.4  Changed disease of patient_id 505 to Hypertension.");


// patient 507 has been discharged and removed from the system
db.patients.deleteOne({ patient_id: 507 });
print("\n4.1  Deleted patient with patient_id 507.");

// remove doctors who have less than 3 years of experience
db.doctors.deleteMany({ experience: { $lt: 3 } });
print("4.2  Deleted doctors with less than 3 years of experience.");

// patient 501's treatment is complete — remove the status field
db.patients.updateOne(
  { patient_id: 501 },
  { $unset: { status: "" } }
);
print("4.3  Removed status field from patient_id 501.");


// final check — see all remaining patients and doctors
print("\n--- Final: All Patients ---");
db.patients.find({}, { _id: 0 }).forEach(printjson);

print("\n--- Final: All Doctors ---");
db.doctors.find({}, { _id: 0 }).forEach(printjson);
