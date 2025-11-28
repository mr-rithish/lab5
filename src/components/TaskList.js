
import React from "react";

const TaskList = ({ tasks, deleteTask }) => {
  return (
    <div className="task-list">
      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks added yet.</p>
      ) : (
        tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <p>{task.text}</p>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;