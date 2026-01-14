const db = require('../db/database');

exports.getAllElections = () => {
  return db.query('SELECT * FROM elections');
};

exports.createElection = (election) => {
  return db.query('INSERT INTO elections VALUES (?, ?)', [election.election_id, election.election_type]);
};

exports.updateElection = (election_id, election_type) => {
  return db.query('UPDATE elections SET election_type=? WHERE election_id=?', [election_type, election_id]);
};

exports.deleteElection = (election_id) => {
  return db.query('DELETE FROM elections WHERE election_id=?', [election_id]);
};