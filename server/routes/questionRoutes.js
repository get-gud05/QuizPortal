const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const questionController = require("../controllers/questionController");

router.post("/", authMiddleware, questionController.addQuestion);
router.get("/", authMiddleware, questionController.getQuestions);
router.put("/:id", authMiddleware, questionController.updateQuestion);
router.delete("/:id", authMiddleware, questionController.deleteQuestion);

module.exports = router;