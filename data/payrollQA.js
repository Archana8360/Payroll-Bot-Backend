require("../config/db"); // Import your DB connection from config folder
const Question = require("../models/Question"); // your Question model

/**
 * Fetch questions and map them to a number-based menu
 * This preserves the
 *  current chatbot functionality
 */
async function getPayrollQA() {
  try {
    const questions = await Question.find().sort({ createdAt: 1 });
    const payrollQA = {};

    // Map DB entries to numbered options
    questions.forEach((q, index) => {
      payrollQA[(index + 1).toString()] = `*${q.question}* 💡\n${q.answer}`;
    });

    // Main menu
    payrollQA['main_menu'] = `Hello! Welcome to the Automated Payroll Assistant.\n\nHow can I help you today?\nReply with a number:\n${questions.map((q, i) => `*${i + 1}.* ${q.question}`).join('\n')}`;

    // Fallback
    payrollQA['fallback'] = `I didn't understand that. Reply with 1–${questions.length} or type 'menu' to see options again.`;

    return payrollQA;
  } catch (err) {
    console.error("Error fetching payroll QA:", err);
    return {
      main_menu: "Hello! Payroll Assistant is currently unavailable.",
      fallback: "Try again later.",
    };
  }
}

/**
 * Fetch knowledge base text from DB (optional)
 */
async function getKnowledgeBaseText() {
  try {
    const questions = await Question.find().sort({ createdAt: 1 });
    const knowledgeBaseText = `Fact Sheet:\n\n${questions.map((q, i) => `${i + 1}. ${q.question}: ${q.answer}`).join('\n')}`;
    return knowledgeBaseText;
  } catch (err) {
    console.error("Error fetching knowledge base:", err);
    return "Knowledge base currently unavailable.";
  }
}

module.exports = { getPayrollQA, getKnowledgeBaseText };
