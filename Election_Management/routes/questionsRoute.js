const express = require("express");
const router = express.Router();
const questionsController = require("../controllers/questionsController");

// different routes for list,add
router.get("/q1", questionsController.firstQuestion);
router.get("/q2", questionsController.secondQuestion);
router.get("/q3", questionsController.thirdQuestion);
router.get("/q4", questionsController.fourthQuestion);
router.get("/q5", questionsController.fifthQuestion);
router.get("/q6", questionsController.sixthQuestion);
router.get("/q7", questionsController.seventhQuestion);
router.get("/q8", questionsController.eighthQuestion);

module.exports = router;
