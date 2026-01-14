const express = require("express");
const db = require('./db/database');
const swaggerUi = require("swagger-ui-express");


const app = express();
const port = 3000;

// Load the Swagger file
const swaggerDocument = require('./swagger.json');

const voterRoute = require("./routes/voterRoute");
const candidateRoute = require("./routes/candidateRoute");
const electionRoute = require("./routes/electionRoute");
const voteRoute = require("./routes/voteRoute");
const questionRoute = require("./routes/questionsRoute");

// check database connection
async function testConnection() {
  try {
    await db.query('SELECT 1');
    console.log("Connected to MySQL database.");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}
testConnection();

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// used for parsing json data
app.use(express.json());

// used for parsing form data
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
    res.send("Voting App running...")
});

// Voter Routes - middleware
app.use("/voter", voterRoute);

// Candidate Routes - middleware
app.use("/candidate", candidateRoute);

// Election Routes - middleware
app.use("/election", electionRoute);

// Vote Routes - middleware
app.use("/vote", voteRoute);

// Questions Routes - middleware
app.use("/questions", questionRoute);


app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});
