const express = require("express");
const router = express.Router();
const candidateController = require("../controllers/candidateController");

// different routes for list,add,update and delete
router.get("/list", candidateController.getAllCandidates);
router.post("/add", candidateController.createCandidate);
router.put("/update/:candidate_id", candidateController.updateCandidate);
router.delete("/delete/:candidate_id", candidateController.deleteCandidate);

module.exports = router;
