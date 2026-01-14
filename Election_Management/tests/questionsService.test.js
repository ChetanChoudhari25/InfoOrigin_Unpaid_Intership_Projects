const db = require('../db/database');
const questionService = require("../services/questionsService");

describe("Question Service", () => {
  test("Q1 - Get candidates in Parliament election", async () => {
    const result = await questionService.getCandidatesInParliamentElection();
    expect(Array.isArray(result)).toBe(true);
  });

  test("Q2 - Count candidates per election type", async () => {
    const result = await questionService.countCandidatesPerElectionType();
    expect(result[0]).toHaveProperty("NO_of_Candidates");
  });

  test("Q3 - Gender count of candidates in Parliament", async () => {
    const result = await questionService.candidateGenderCountParliament();
    expect(result[0]).toHaveProperty("gender");
  });

  test("Q4 - Female voters for candidate 2", async () => {
    const result = await questionService.femaleVotersForCandidate();
    expect(result[0]).toHaveProperty("voter_id");
  });

  test("Q5 - Total votes per candidate", async () => {
    const result = await questionService.totalVotesPerCandidate();
    expect(result[0]).toHaveProperty("total_votes");
  });

  test("Q6 - Parliament vote counts", async () => {
    const result = await questionService.votesForParliamentCandidates();
    expect(result[0]).toHaveProperty("candidate_name");
  });

  test("Q7 - Candidates above 50 years", async () => {
    const result = await questionService.candidatesAbove50Parliament();
    expect(result[0]).toHaveProperty("age");
  });

  test("Q8 - Male voters above 50 in parliament", async () => {
    const result = await questionService.maleVotersAbove50Parliament();
    expect(result[0]).toHaveProperty("name");
  });
});
afterAll(async () => {
  await db.end();
});