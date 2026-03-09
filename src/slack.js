// const { App } = require("@slack/bolt");
// const generateSQL = require("./gemini");
// const runQuery = require("./queryRunner");

// require("dotenv").config();

// const app = new App({
//   token: process.env.SLACK_BOT_TOKEN,
//   signingSecret: process.env.SLACK_SIGNING_SECRET
// });

// app.command("/ask-data", async ({ command, ack, respond }) => {

//   await ack();

//   const question = command.text;

//   try {

//     const sql = await generateSQL(question);

//     const result = await runQuery(sql);

//     await respond({
//       text: `
// Generated SQL:
// \`\`\`
// ${sql}
// \`\`\`

// Result:
// \`\`\`
// ${JSON.stringify(result, null, 2)}
// \`\`\`
// `
//     });

//   } catch (error) {

//     await respond({
//       text: `
// Error:
// \`\`\`
// ${error.message}
// \`\`\`
// `
//     });

//   }

// });

// module.exports = app;


require("dotenv").config();

const { App } = require("@slack/bolt");
const generateSQL = require("./gemini");
const runQuery = require("./queryRunner");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET
});

app.command("/ask-data", async ({ command, ack, respond }) => {

  await ack();

  const question = command.text;

  try {

    let sql = await generateSQL(question);

    // ✅ Clean SQL from markdown or quotes
    sql = sql
      .replace(/```sql/g, "")
      .replace(/```/g, "")
      .replace(/"/g, "")
      .trim();

    console.log("Generated SQL:", sql);

    const result = await runQuery(sql);

    // Format result nicely
    const formattedResult = result.length
      ? JSON.stringify(result, null, 2)
      : "No data found";

    await respond({
      text: `
*Generated SQL*
\`\`\`
${sql}
\`\`\`

*Result*
\`\`\`
${formattedResult}
\`\`\`
`
    });

  } catch (error) {

    console.error("Error:", error);

    await respond({
      text: `
*Error*
\`\`\`
${error.message}
\`\`\`
`
    });

  }

});

module.exports = app;