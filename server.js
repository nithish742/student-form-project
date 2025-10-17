import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());
app.use(express.static(".")); // Serve files like index.html

// when browser opens localhost:3000
app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/index.html");
});

// when user submits form
app.post("/student", (req, res) => {
  const { name, roll } = req.body;
  console.log("Received:", name, roll);
  res.json({ message: `Data received for ${name} (Roll: ${roll})` });
});

app.listen(3000, () => {
  console.log("🚀 Student API running on port 3000");
});
