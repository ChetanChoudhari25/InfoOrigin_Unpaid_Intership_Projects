// tests/voterService.test.js
const db = require('../db/database');
const voterService = require('../services/voterService');
const voterModel = require('../models/voterModel');

// Mock the entire voterModel module
jest.mock('../models/voterModel');

describe('Voter Service Tests', () => {

  beforeEach(() => {
    jest.clearAllMocks();  // Clear mocks before each test
  });

  test('getAllVoters should return list of voters', async () => {
    const mockVoters = [{ voter_id: 1, name: 'Alice' }];
    // mock getAllVoters to return mock data
    voterModel.getAllVoters.mockResolvedValue([mockVoters]);

    const voters = await voterService.getAllVoters();

    expect(voterModel.getAllVoters).toHaveBeenCalledTimes(1);
    expect(voters).toEqual(mockVoters);
  });

  test('createVoter should throw error if required fields missing', async () => {
    const incompleteVoter = { name: 'Bob' }; // Missing voter_id, email

    await expect(voterService.createVoter(incompleteVoter))
      .rejects
      .toThrow('Missing required fields');

    expect(voterModel.createVoter).not.toHaveBeenCalled();
  });

  test('createVoter should call model createVoter on valid data', async () => {
    const newVoter = { voter_id: 2, name: 'Bob', email: 'bob@example.com' };

    // mock model createVoter to resolve successfully
    voterModel.createVoter.mockResolvedValue();

    await voterService.createVoter(newVoter);

    expect(voterModel.createVoter).toHaveBeenCalledWith(newVoter);
  });

  test('updateVoter should throw error if voter not found', async () => {
    // mock updateVoter to return affectedRows=0 (no update)
    voterModel.updateVoter.mockResolvedValue([{ affectedRows: 0 }]);

    await expect(voterService.updateVoter(123, {}))
      .rejects
      .toThrow('Voter not found');
  });

  test('deleteVoter should throw error if voter not found', async () => {
    voterModel.deleteVoter.mockResolvedValue([{ affectedRows: 0 }]);

    await expect(voterService.deleteVoter(123))
      .rejects
      .toThrow('Voter not found');
  });
});
// in your test file (after all tests)
afterAll(async () => {
  await db.end();
});
