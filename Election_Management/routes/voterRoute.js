const express = require("express");
const router = express.Router();
const voterController = require("../controllers/voterController");

// different routes for list,add,update and delete
router.get("/list", voterController.getAllVoters);
router.post("/add", voterController.createVoter);
router.put("/update/:voter_id", voterController.updateVoter);
router.delete("/delete/:voter_id", voterController.deleteVoter);

module.exports = router;
