const express = require("express");
const router = express.Router();
const electionController = require("../controllers/electionController");

// different routes for list,add,update and delete
router.get("/list", electionController.getAllElections);
router.post("/add", electionController.createElection);
router.put("/update/:election_id", electionController.updateElection);
router.delete("/delete/:election_id", electionController.deleteElection);

module.exports = router;
