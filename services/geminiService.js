const {
  GoogleGenerativeAI,
} = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

async function evaluateAnswer(
  question,
  answer
) {
  const prompt = `
You are an interview evaluator.

Question:
${question}

Candidate Answer:
${answer}

Give:

Technical Score: x/10
Communication Score: x/10
Overall Score: x/10

Suggestions:
- point 1
- point 2
`;

  const result =
    await model.generateContent(prompt);

  return result.response.text();
}

module.exports = {
  evaluateAnswer,
};