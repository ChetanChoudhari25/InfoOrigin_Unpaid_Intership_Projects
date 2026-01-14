const Questions = require("../models/questionsModel");

// Q1 
exports.getCandidatesInParliamentElection = () => {
  return Questions.runQuery(`
    SELECT DISTINCT c.name
    FROM candidates c
    JOIN votes v ON c.candidate_id = v.candidate_id
    JOIN elections e ON v.election_id = e.election_id
    WHERE e.election_type = 'parliament'
  `);
};

// Q2
exports.countCandidatesPerElectionType = () => {
  return Questions.runQuery(`
    SELECT e.election_type, COUNT(DISTINCT v.candidate_id) AS NO_of_Candidates
    FROM elections e
    JOIN votes v ON v.election_id = e.election_id
    GROUP BY e.election_type
  `);
};

// Q3
exports.candidateGenderCountParliament = () => {
  return Questions.runQuery(`
    SELECT c.gender, COUNT(c.candidate_id) AS total_candidates
    FROM candidates c
    JOIN votes v ON c.candidate_id = v.candidate_id
    JOIN elections e ON v.election_id = e.election_id
    WHERE e.election_type = 'parliament'
    GROUP BY c.gender
  `);
};

// Q4
exports.femaleVotersForCandidate = () => {
  return Questions.runQuery(`
    SELECT v.voter_id, v.name AS voter_name, v.email
    FROM voters v
    JOIN votes vo ON v.voter_id = vo.voter_id
    WHERE v.gender = 'Female' AND vo.candidate_id = '2'
  `);
};

// Q5
exports.totalVotesPerCandidate = () => {
  return Questions.runQuery(`
    SELECT c.candidate_id, c.name AS candidate_name, COUNT(vo.vote_id) AS total_votes
    FROM candidates c
    LEFT JOIN votes vo ON c.candidate_id = vo.candidate_id
    GROUP BY c.candidate_id, c.name
    ORDER BY total_votes DESC
  `);
};

// Q6
exports.votesForParliamentCandidates = () => {
  return Questions.runQuery(`
    SELECT c.candidate_id, c.name AS candidate_name, COUNT(vo.vote_id) AS total_votes
    FROM candidates c
    JOIN votes vo ON c.candidate_id = vo.candidate_id
    JOIN elections e ON vo.election_id = e.election_id
    WHERE e.election_type = 'parliament'
    GROUP BY c.candidate_id, c.name
    ORDER BY total_votes DESC
  `);
};

// Q7
exports.candidatesAbove50Parliament = () => {
  return Questions.runQuery(`
    SELECT c.candidate_id, c.name, c.dob,
      YEAR(CURDATE()) - YEAR(STR_TO_DATE(c.dob, '%Y-%m-%d')) - 
      (RIGHT(CURDATE(), 5) < RIGHT(STR_TO_DATE(c.dob, '%Y-%m-%d'), 5)) AS age
    FROM candidates c
    JOIN votes vo ON c.candidate_id = vo.candidate_id
    JOIN elections e ON vo.election_id = e.election_id
    WHERE e.election_type = 'parliament' AND
      (YEAR(CURDATE()) - YEAR(STR_TO_DATE(c.dob, '%Y-%m-%d')) - 
      (RIGHT(CURDATE(), 5) < RIGHT(STR_TO_DATE(c.dob, '%Y-%m-%d'), 5))) > 50
    GROUP BY c.candidate_id, c.name, c.dob
  `);
};

// Q8
exports.maleVotersAbove50Parliament = () => {
  return Questions.runQuery(`
    SELECT v.voter_id, v.name, v.dob,
      YEAR(CURDATE()) - YEAR(STR_TO_DATE(v.dob, '%Y-%m-%d')) - 
      (RIGHT(CURDATE(), 5) < RIGHT(STR_TO_DATE(v.dob, '%Y-%m-%d'), 5)) AS age
    FROM voters v
    JOIN votes vo ON v.voter_id = vo.voter_id
    JOIN elections e ON vo.election_id = e.election_id
    WHERE v.gender = 'Male' AND e.election_type = 'parliament' AND
      (YEAR(CURDATE()) - YEAR(STR_TO_DATE(v.dob, '%Y-%m-%d')) - 
      (RIGHT(CURDATE(), 5) < RIGHT(STR_TO_DATE(v.dob, '%Y-%m-%d'), 5))) > 50
    GROUP BY v.voter_id, v.name, v.dob
  `);
};
