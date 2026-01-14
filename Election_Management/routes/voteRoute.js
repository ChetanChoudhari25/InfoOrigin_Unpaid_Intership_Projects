const express = require("express");
const router = express.Router();
const voteController = require("../controllers/voteController");

// different routes for list,add
router.get("/list", voteController.getAllVotes);
router.post("/add", voteController.createVote);

module.exports = router;
