const Question = require("../models/Question");

exports.getQuestions = async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
};

exports.addQuestion = async (req, res) => {
  const { question, answer } = req.body;
  const q = new Question({ question, answer });
  await q.save();
  res.json(q);
};

exports.deleteQuestion = async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  res.json({ message: "Question deleted" });
};

exports.updateQuestion = async (req, res) => {
  try {
    const { question, answer } = req.body;
    const updatedQuestion = await Question.findByIdAndUpdate(
      req.params.id,
      { question, answer },
      { new: true } // returns the updated document
    );
    if (!updatedQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.json(updatedQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
