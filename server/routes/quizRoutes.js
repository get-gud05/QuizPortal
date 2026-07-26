const express = require("express");
const router = express.Router();

const quizController = require("../controllers/quizController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, quizController.getQuiz);
router.put("/", authMiddleware, quizController.updateQuiz);

module.exports = router;