const express = require("express");
const cors = require("cors");

console.log("🚀 File started");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];
let id = 1;

// GET
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: id++,
    title,
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PATCH
// PATCH (update task)
app.patch("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, completed } = req.body;

  // Update title if provided
  if (title !== undefined) {
    task.title = title;
  }

  // Update completed if provided
  if (completed !== undefined) {
    task.completed = completed;
  }

  res.json(task);
});

// DELETE
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ message: "Task deleted" });
});

// START SERVER
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});