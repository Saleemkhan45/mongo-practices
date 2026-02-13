const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

let students;

async function connectDB() {
  await client.connect();
  console.log("MongoDB connected");

  const db = client.db("SchoolDB");
  students = db.collection("students");
}

connectDB();

app.get("/students", async (req, res) => {
  const data = await students.find().toArray();
  res.json(data);
});

app.post("/students", async (req, res) => {
  await students.insertOne(req.body);
  res.json({ message: "Student added" });
});

app.put("/students/:name", async (req, res) => {
  await students.updateOne(
    { name: req.params.name },
    { $set: req.body }
  );
  res.json({ message: "Student updated" });
});

app.delete("/students/:name", async (req, res) => {
  await students.deleteOne({ name: req.params.name });
  res.json({ message: "Student deleted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
