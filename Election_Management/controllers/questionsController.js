const questionService = require("../services/questionsService");

exports.firstQuestion = async (req, res) => {
  try {
    const data = await questionService.getCandidatesInParliamentElection();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.secondQuestion = async (req, res) => {
  try {
    const data = await questionService.countCandidatesPerElectionType();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.thirdQuestion = async (req, res) => {
  try {
    const data = await questionService.candidateGenderCountParliament();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.fourthQuestion = async (req, res) => {
  try {
    const data = await questionService.femaleVotersForCandidate();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.fifthQuestion = async (req, res) => {
  try {
    const data = await questionService.totalVotesPerCandidate();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.sixthQuestion = async (req, res) => {
  try {
    const data = await questionService.votesForParliamentCandidates();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.seventhQuestion = async (req, res) => {
  try {
    const data = await questionService.candidatesAbove50Parliament();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.eighthQuestion = async (req, res) => {
  try {
    const data = await questionService.maleVotersAbove50Parliament();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
