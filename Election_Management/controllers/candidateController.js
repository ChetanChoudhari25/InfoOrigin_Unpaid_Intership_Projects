const candidateService = require('../services/candidateService');

exports.getAllCandidates = async (req, res) => {
  try {
    const candidates = await candidateService.getAllCandidates();
    res.status(200).json(candidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createCandidate = async (req, res) => {
  try {
    await candidateService.createCandidate(req.body);
    res.status(201).json({ message: "Candidate added successfully." });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.updateCandidate = async (req, res) => {
  try {
    await candidateService.updateCandidate(req.params.candidate_id, req.body);
    res.status(200).json({ message: "Candidate updated successfully." });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteCandidate = async (req, res) => {
  try {
    await candidateService.deleteCandidate(req.params.candidate_id);
    res.status(200).json({ message: "Candidate deleted successfully." });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

