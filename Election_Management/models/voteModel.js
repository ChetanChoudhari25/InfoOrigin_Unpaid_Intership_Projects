const db = require('../db/database');

exports.getAllVotes = () => {
  return db.query('SELECT * FROM votes');
};

exports.createVote = ({ vote_id, voter_id, candidate_id, election_id }) => {
  return db.query('INSERT INTO votes VALUES (?, ?, ?, ?)', [vote_id, voter_id, candidate_id, election_id]);
};
