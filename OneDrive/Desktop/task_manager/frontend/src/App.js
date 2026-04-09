import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // EDIT STATES
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/tasks");
      const data = await res.json();
      setTasks(data);
      setError("");
    } catch {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!title.trim()) {
      alert("Task cannot be empty");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
      });

      const newTask = await res.json();
      setTasks([...tasks, newTask]);
      setTitle("");
    } catch {
      setError("Failed to add task");
    }
  };

  // ✅ FIXED Toggle task
  const toggleTask = async (task) => {
    try {
      const res = await fetch(`http://localhost:5000/tasks/${task.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ completed: !task.completed })
      });

      const updated = await res.json();

      setTasks(tasks.map(t => (t.id === task.id ? updated : t)));
    } catch {
      setError("Failed to update task");
    }
  };

  // ✅ EDIT task
  const updateTask = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: editText })
      });

      const updated = await res.json();

      setTasks(tasks.map(t => (t.id === id ? updated : t)));
      setEditId(null);
      setEditText("");
    } catch {
      setError("Failed to update task");
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "DELETE"
      });

      setTasks(tasks.filter(t => t.id !== id));
    } catch {
      setError("Failed to delete task");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Task Manager</h2>

      {/* Input */}
      <div style={{ marginBottom: "10px" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Loading */}
      {loading && <p>Loading tasks...</p>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Task List */}
      <ul>
        {tasks.map(task => (
          <li key={task.id} style={{ marginBottom: "8px" }}>
            {editId === task.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => updateTask(task.id)}>Save</button>
              </>
            ) : (
              <>
                <span
                  onClick={() => toggleTask(task)}
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                    cursor: "pointer"
                  }}
                >
                  {task.title}
                </span>

                <button
                  onClick={() => {
                    setEditId(task.id);
                    setEditText(task.title);
                  }}
                  style={{ marginLeft: "10px" }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;