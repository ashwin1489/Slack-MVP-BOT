require("dotenv").config();
const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: process.env.GOOGLE_API_KEY,
  temperature: 0,
});

async function generateSQL(question) {

  const prompt = `
You are a SQL generator.

Database table:

sales_daily(
date,
region,
category,
revenue,
orders,
created_at
)

Return ONLY SQL.
Only a single SELECT statement.

User Question:
${question}
`;

  const result = await model.invoke(prompt);

  return result.content.trim();
}

module.exports = generateSQL;