const electionService = require('../services/electionService');

exports.getAllElections = async (req, res) => {
  try {
    const elections = await electionService.getAllElections();
    res.status(200).json(elections);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createElection = async (req, res) => {
  try {
    await electionService.createElection(req.body);
    res.status(201).json({ message: 'Election added successfully.' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateElection = async (req, res) => {
  try {
    await electionService.updateElection(req.params.election_id, req.body.election_type);
    res.status(200).json({ message: 'Election updated successfully.' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteElection = async (req, res) => {
  try {
    await electionService.deleteElection(req.params.election_id);
    res.status(200).json({ message: 'Election deleted successfully.' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
