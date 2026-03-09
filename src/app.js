require("dotenv").config();
const app = require("./slack");

(async () => {

  await app.start(process.env.PORT);

  console.log("⚡ Slack AI Data Bot running");

})();