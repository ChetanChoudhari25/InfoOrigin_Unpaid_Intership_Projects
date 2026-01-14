// controllers/voterController.js
const voterService = require('../services/voterService');

exports.getAllVoters = async (req, res) => {
  try {
    const voters = await voterService.getAllVoters();
    res.status(200).json(voters);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createVoter = async (req, res) => {
  try {
    await voterService.createVoter(req.body);
    res.status(201).json({ message: "Voter added successfully." });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateVoter = async (req, res) => {
  try {
    await voterService.updateVoter(req.params.voter_id, req.body);
    res.status(200).json({ message: "Voter updated successfully." });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteVoter = async (req, res) => {
  try {
    await voterService.deleteVoter(req.params.voter_id);
    res.status(200).json({ message: "Voter deleted successfully." });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
