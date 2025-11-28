
import React, { Component } from "react";

class AddTask extends Component {
  constructor(props) {
    super(props);

    // 4️⃣ State to manage text
    this.state = {
      taskText: ""
    };
  }

  handleAdd = () => {
    const { taskText } = this.state;

    if (!taskText.trim()) return;

    // 2️⃣ ES6 template literals
    const formattedText = `Task: ${taskText}`;

    this.props.addTask(formattedText);

    this.setState({ taskText: "" });
  };

  render() {
    const { taskText } = this.state;

    const formStyle = {
      margin: "20px auto",
      width: "300px",
      padding: "20px",
      background: "#fafafa",
      borderRadius: "8px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
    };

    return (
      <div style={formStyle}>
        <h2>Add a New Task</h2>

        <input
          type="text"
          className="input"
          placeholder="Enter task"
          value={taskText}
          onChange={(e) => this.setState({ taskText: e.target.value })}
        />

        {/* 6️⃣ Add Task button */}
        <button onClick={this.handleAdd}>Add Task</button>
      </div>
    );
  }
}

export default AddTask;