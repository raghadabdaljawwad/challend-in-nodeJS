import express from "express";
const app = express();
app.use(express.json());

let todos = [];
let id = 1;

// Create
app.post("/todos", (req, res) => {
  const todo = { id: id++, ...req.body };
  todos.push(todo);
  res.json(todo);
});

app.get("/todos", (req, res) => res.json(todos));

app.put("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id === +req.params.id);
  if (!todo) return res.status(404).json({ message: "Not found" });
  Object.assign(todo, req.body);
  res.json(todo);
});

app.delete("/todos/:id", (req, res) => {
  todos = todos.filter(t => t.id !== +req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(3000);
