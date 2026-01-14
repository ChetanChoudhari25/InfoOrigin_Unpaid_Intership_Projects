const db = require('../db/database');
const candidateService = require('../services/candidateService');
const candidateModel = require('../models/candidateModel');

jest.mock('../models/candidateModel');

describe('Candidate Service Tests', () => {
  beforeEach(() => jest.clearAllMocks());

  test('getAllCandidates returns data', async () => {
    candidateModel.getAllCandidates.mockResolvedValue([{ candidate_id: 1, name: 'Alice' }]);

    const data = await candidateService.getAllCandidates();
    expect(data).toEqual([{ candidate_id: 1, name: 'Alice' }]);
  });

//   test('createCandidate throws if required fields missing', async () => {
//     await expect(candidateService.createCandidate({ name: 'Bob' }))
//       .rejects.toThrow('Missing required fields');
//   });

  test('createCandidate throws if required fields missing', async () => {
  await expect(() => candidateService.createCandidate({})).toThrow('Missing required fields');
});


  test('updateCandidate throws if not found', async () => {
    candidateModel.updateCandidate.mockResolvedValue([{ affectedRows: 0 }]);
    await expect(candidateService.updateCandidate(99, {}))
      .rejects.toThrow('Candidate not found');
  });

  test('deleteCandidate throws if not found', async () => {
    candidateModel.deleteCandidate.mockResolvedValue([{ affectedRows: 0 }]);
    await expect(candidateService.deleteCandidate(99))
      .rejects.toThrow('Candidate not found');
  });
});
afterAll(async () => {
  await db.end();
});