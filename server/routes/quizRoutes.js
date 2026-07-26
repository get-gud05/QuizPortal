const express = require("express");
const router = express.Router();

const quizController = require("../controllers/quizController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, quizController.createQuiz);

module.exports = router;