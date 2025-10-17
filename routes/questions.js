const express = require("express");
const { getQuestions, addQuestion, updateQuestion, deleteQuestion } = require("../controllers/questionController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/", protect, getQuestions);
router.post("/", protect, addQuestion);
router.put("/:id", protect, updateQuestion);
router.delete("/:id", protect, deleteQuestion);

module.exports = router;
