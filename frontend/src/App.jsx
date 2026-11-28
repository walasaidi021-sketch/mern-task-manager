import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5001/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  // Lire les tâches depuis le backend
  const loadTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
      setError("");
    } catch {
      setError("Impossible de joindre le backend");
    }
  };

  // Au premier affichage de la page, on charge les tâches
  useEffect(() => {
    loadTasks();
  }, []);

  // Envoyer une nouvelle tâche au backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error();
      setTitle("");
      loadTasks();
    } catch {
      setError("Impossible d'ajouter la tâche");
    }
  };

  return (
    <div className="container">
      <h1>Gestionnaire de tâches (MERN)</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nouvelle tâche..."
        />
        <button type="submit">Ajouter</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="list">
        {tasks.map((task) => (
          <li key={task._id}>{task.title}</li>
        ))}
        {tasks.length === 0 && <li className="empty">Aucune tâche.</li>}
      </ul>
    </div>
  );
}

export default App;