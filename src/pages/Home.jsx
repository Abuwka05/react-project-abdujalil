import React from "react";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to the Counter App 🎉</h1>
      <p style={{ marginTop: "15px", fontSize: "18px", lineHeight: "1.6" }}>
        This is a simple React application where you can increase, decrease, and reset a counter.
        <br />Built with React, Hooks, and React Router for navigation.
      </p>
    </div>
  );
}

export default Home;
