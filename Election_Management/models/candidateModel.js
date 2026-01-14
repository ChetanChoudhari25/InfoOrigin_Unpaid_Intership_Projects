const db = require('../db/database');

exports.getAllCandidates = () => db.query("SELECT * FROM candidates");

exports.createCandidate = (data) => {
  const { candidate_id, name, gender, aadhar_id, dob, email, contact_no } = data;
  return db.query("INSERT INTO candidates VALUES (?, ?, ?, ?, ?, ?, ?)",
    [candidate_id, name, gender, aadhar_id, dob, email, contact_no]);
};

exports.updateCandidate = (id, data) => {
  const { name, gender, aadhar_id, dob, email, contact_no } = data;
  return db.query(
    "UPDATE candidates SET name=?, gender=?, aadhar_id=?, dob=?, email=?, contact_no=? WHERE candidate_id=?",
    [name, gender, aadhar_id, dob, email, contact_no, id]
  );
};

exports.deleteCandidate = (id) => db.query("DELETE FROM candidates WHERE candidate_id=?", [id]);