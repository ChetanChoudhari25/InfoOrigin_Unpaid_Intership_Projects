const candidateModel = require('../models/candidateModel');

exports.getAllCandidates = () => candidateModel.getAllCandidates();

exports.createCandidate = (data) => {
  const { candidate_id, name, gender, aadhar_id, dob, email, contact_no } = data;
  if (!candidate_id || !name || !email) throw new Error('Missing required fields');
  return candidateModel.createCandidate(data);
};

exports.updateCandidate = async (id, data) => {
  const [result] = await candidateModel.updateCandidate(id, data);
  if (result.affectedRows === 0) throw new Error('Candidate not found');
};

exports.deleteCandidate = async (id) => {
  const [result] = await candidateModel.deleteCandidate(id);
  if (result.affectedRows === 0) throw new Error('Candidate not found');
};
