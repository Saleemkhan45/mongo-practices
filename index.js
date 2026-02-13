const { MongoClient } = require("mongodb");

// const url = "mongodb://localhost:27017";
// const client = new MongoClient(url);

// async function run() {
//   await client.connect();
//   console.log("MongoDB connected");

//   const db = client.db("SchoolDB");
//   const students = db.collection("students");

//   const allStudents = await students.find().toArray();
//   console.log(allStudents);

//   await client.close();
// }

// run();

// const url = "mongodb://localhost:27017";
// const client = new MongoClient(url);

// async function run() {
//   await client.connect();
//   console.log("MongoDB connected");

//   const db = client.db("SchoolDB");
//   const students = db.collection("students");

//   // 1️⃣ INSERT ONE STUDENT
//   await students.insertOne({
//     name: "Node Student",
//     age: 20,
//     city: "Lahore",
//     marks: 87,
//     subjects: ["Math", "Computer"],
//     isActive: true,
//     createdAt: new Date()
//   });
//   console.log("Student inserted");

//   // 2️⃣ UPDATE ONE STUDENT
//   await students.updateOne(
//     { name: "Node Student" },
//     { $set: { marks: 95 } }
//   );
//   console.log("Student updated");

//   // 3️⃣ DELETE ONE STUDENT
//   // await students.deleteOne({ name: "Node Student" });
//   // console.log("Student deleted");

//   // 4️⃣ SHOW ALL STUDENTS
//   const allStudents = await students.find().toArray();
//   console.log(allStudents);

//   await client.close();
// }

// run();