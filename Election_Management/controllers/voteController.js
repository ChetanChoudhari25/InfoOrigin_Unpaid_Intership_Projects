const voteService = require('../services/voteService');

exports.getAllVotes = async (req, res) => {
  try {
    const votes = await voteService.getAllVotes();
    res.status(200).json(votes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createVote = async (req, res) => {
  try {
    await voteService.createVote(req.body);
    res.status(201).json({ message: 'Vote recorded successfully.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};