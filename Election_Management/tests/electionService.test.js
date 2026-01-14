const db = require('../db/database');
const electionService = require('../services/electionService');
const electionModel = require('../models/electionModel');

jest.mock('../models/electionModel');

describe('Election Service Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('getAllElections should return list of elections', async () => {
    const mockElections = [{ election_id: 1, election_type: 'Parliament' }];
    electionModel.getAllElections.mockResolvedValue([mockElections]);
    const elections = await electionService.getAllElections();
    expect(elections).toEqual(mockElections);
  });

  test('createElection should throw error on missing fields', async () => {
    const incompleteElection = { election_id: 1 };
    await expect(electionService.createElection(incompleteElection))
      .rejects.toThrow('Missing required fields');
    expect(electionModel.createElection).not.toHaveBeenCalled();
  });

  test('createElection should call model on valid input', async () => {
    const newElection = { election_id: 1, election_type: 'State' };
    electionModel.createElection.mockResolvedValue();
    await electionService.createElection(newElection);
    expect(electionModel.createElection).toHaveBeenCalledWith(newElection);
  });

  test('updateElection should throw error if not found', async () => {
    electionModel.updateElection.mockResolvedValue([{ affectedRows: 0 }]);
    await expect(electionService.updateElection(1, 'Updated'))
      .rejects.toThrow('Election not found');
  });

  test('deleteElection should throw error if not found', async () => {
    electionModel.deleteElection.mockResolvedValue([{ affectedRows: 0 }]);
    await expect(electionService.deleteElection(1))
      .rejects.toThrow('Election not found');
  });
});
afterAll(async () => {
  await db.end();
});
