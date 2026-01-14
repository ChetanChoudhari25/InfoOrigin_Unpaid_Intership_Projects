// models/voterModel.js
const db = require('../db/database');

const getAllVoters = () => db.query("SELECT * FROM voters");

const createVoter = (voter) => {
  const { voter_id, name, gender, aadhar_id, dob, email, contact_no } = voter;
  return db.query("INSERT INTO voters VALUES (?, ?, ?, ?, ?, ?, ?)", 
    [voter_id, name, gender, aadhar_id, dob, email, contact_no]);
};

const updateVoter = (voter_id, voter) => {
  const { name, gender, aadhar_id, dob, email, contact_no } = voter;
  return db.query("UPDATE voters SET name=?, gender=?, aadhar_id=?, dob=?, email=?, contact_no=? WHERE voter_id=?", 
    [name, gender, aadhar_id, dob, email, contact_no, voter_id]);
};

const deleteVoter = (voter_id) => {
  return db.query("DELETE FROM voters WHERE voter_id=?", [voter_id]);
};

module.exports = {
  getAllVoters,
  createVoter,
  updateVoter,
  deleteVoter
};
