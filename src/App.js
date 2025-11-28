import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import TimerPage from "./pages/TimerPage";
import TasksPage from "./pages/TasksPage";
import AddTaskPage from "./pages/AddTaskPage";
import Footer from "./components/Footer";

const App = () => {
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text }]);
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Inline header CSS
  const headerStyle = {
    backgroundColor: "#333",
    color: "white",
    padding: "15px",
    textAlign: "center"
  };

  return (
    <div>
      {/* 1️⃣ JSX Heading */}
      <header style={headerStyle}>
        <h1>React Task Tracker App</h1>
      </header>

      {/* Navigation */}
      <nav className="navbar">
        <Link to="/">Timer</Link>
        <Link to="/tasks">Task List</Link>
        <Link to="/add">Add Task</Link>
      </nav>

      {/* React Router */}
      <div>
      <Routes>
        <Route path="/" element={<TimerPage />} />
        <Route
          path="/tasks"
          element={<TasksPage tasks={tasks} deleteTask={deleteTask} />}
        />
        <Route
          path="/add"
          element={<AddTaskPage addTask={addTask} />}
        />
      </Routes></div>

      <Footer />
    </div>
  );
};

export default App;