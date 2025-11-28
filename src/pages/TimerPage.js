import React, { Component } from "react";

class TimerPage extends Component {
  constructor(props) {
    super(props);
    this.state = { seconds: 0 };
  }

  // 8️⃣ Lifecycle method
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({ seconds: this.state.seconds + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const timerStyle = {
      padding: "20px",
      textAlign: "center"
    };

    return (
      <div style={timerStyle}>
        <h2>Timer</h2>
        <p>Seconds Passed: {this.state.seconds}</p>
      </div>
    );
  }
}

export default TimerPage;