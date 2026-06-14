const express = require("express");
const router = express.Router();
const { evaluateAnswer } = require("../services/geminiService");

router.post("/evaluate", async (req, res) => {
  try {
    const { question, answer } = req.body;

    const feedback = await evaluateAnswer(
      question,
      answer
    );

    res.json({
      success: true,
      feedback
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
});

module.exports = router;