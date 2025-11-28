import React from "react";
import TaskList from "../components/TaskList";

const TasksPage = ({ tasks, deleteTask }) => (
  <div className="page">
    <TaskList tasks={tasks} deleteTask={deleteTask} />
  </div>
);

export default TasksPage;