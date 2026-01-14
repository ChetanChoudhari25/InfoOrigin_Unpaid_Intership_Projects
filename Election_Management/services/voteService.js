const voteModel = require('../models/voteModel');

exports.getAllVotes = async () => {
  const [rows] = await voteModel.getAllVotes();
  return rows;
};

exports.createVote = async (vote) => {
  const requiredFields = ['vote_id', 'voter_id', 'candidate_id', 'election_id'];
  const hasAllFields = requiredFields.every(field => vote[field]);

  if (!hasAllFields) throw new Error('Missing required fields');

  await voteModel.createVote(vote);
};