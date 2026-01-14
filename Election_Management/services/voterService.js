// services/voterService.js
const Voter = require('../models/voterModel');

exports.getAllVoters = async () => {
  const [rows] = await Voter.getAllVoters();
  return rows;
};

exports.createVoter = async (voter) => {
  // simple validation example
  if (!voter.name || !voter.email || !voter.voter_id) {
    throw new Error("Missing required fields");
  }
  await Voter.createVoter(voter);
};

exports.updateVoter = async (voter_id, voter) => {
  const [result] = await Voter.updateVoter(voter_id, voter);
  if (result.affectedRows === 0) {
    throw new Error("Voter not found");
  }
};

exports.deleteVoter = async (voter_id) => {
  const [result] = await Voter.deleteVoter(voter_id);
  if (result.affectedRows === 0) {
    throw new Error("Voter not found");
  }
};
