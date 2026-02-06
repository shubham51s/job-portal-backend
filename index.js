const dotenv = require("dotenv");
dotenv.config({ path: "./process.env" });
const app = require("./app");

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("app started on port no: ", port);
});
