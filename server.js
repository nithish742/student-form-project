import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());
app.use(express.static("."));

app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/index.html");
});

app.post("/student", (req, res) => {
  const { name, roll, secret } = req.body;

  // Check secret
  if (!secret || secret !== "mysecret") {
    return res.status(403).json({ error: "Invalid secret" });
  }

  console.log("Received:", name, roll);
  res.json({ message: `Data received for ${name} (Roll: ${roll})` });
});

const PORT = process.env.PORT || 5000; // use the environment port if available
app.listen(PORT, () => {
  console.log(`🚀 Student API running on port ${PORT}`);
});


