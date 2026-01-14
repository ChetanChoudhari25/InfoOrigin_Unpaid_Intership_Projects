const electionModel = require('../models/electionModel');

exports.getAllElections = async () => {
  const [rows] = await electionModel.getAllElections();
  return rows;
};

exports.createElection = async (election) => {
  if (!election.election_id || !election.election_type) {
    throw new Error('Missing required fields');
  }
  await electionModel.createElection(election);
};

exports.updateElection = async (election_id, election_type) => {
  const [result] = await electionModel.updateElection(election_id, election_type);
  if (result.affectedRows === 0) throw new Error('Election not found');
};

exports.deleteElection = async (election_id) => {
  const [result] = await electionModel.deleteElection(election_id);
  if (result.affectedRows === 0) throw new Error('Election not found');
};