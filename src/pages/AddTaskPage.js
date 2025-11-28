import React from "react";
import AddTask from "../components/AddTask";

const AddTaskPage = ({ addTask }) => (
  <div className="page">
    <AddTask addTask={addTask} />
  </div>
);

export default AddTaskPage;