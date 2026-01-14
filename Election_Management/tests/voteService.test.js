const db = require('../db/database');
const voteService = require('../services/voteService');
const voteModel = require('../models/voteModel');

jest.mock('../models/voteModel');

describe('Vote Service Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('getAllVotes should return list of votes', async () => {
    const mockVotes = [{ vote_id: 1, voter_id: 1 }];
    voteModel.getAllVotes.mockResolvedValue([mockVotes]);

    const votes = await voteService.getAllVotes();

    expect(voteModel.getAllVotes).toHaveBeenCalledTimes(1);
    expect(votes).toEqual(mockVotes);
  });

  test('createVote should throw error if required fields missing', async () => {
    const incompleteVote = { vote_id: 1, voter_id: 2 };

    await expect(voteService.createVote(incompleteVote)).rejects.toThrow('Missing required fields');
    expect(voteModel.createVote).not.toHaveBeenCalled();
  });

  test('createVote should call model createVote on valid data', async () => {
    const newVote = { vote_id: 1, voter_id: 1, candidate_id: 2, election_id: 3 };
    voteModel.createVote.mockResolvedValue();

    await voteService.createVote(newVote);

    expect(voteModel.createVote).toHaveBeenCalledWith(newVote);
  });
});
afterAll(async () => {
  await db.end();
});