import"bootstrap/dist/css/bootstrap.min.css";
import React from "react";

function App() {
  let isLoggedIn = true;
  let age = 20;
  let isStudent = true;

  // 1. If-Else
  let message;

  if (isLoggedIn) {
    message = "Welcome User!";
  } else {
    message = "Please Login";
  }

  return (
    <div>
      <h1>Conditional Rendering in React</h1>

      {/* 1. If-Else */}
      <h2>{message}</h2>

      {/* 2. Ternary Operator */}
      {age >= 18 ? (
        <h2>You are Eligible</h2>
      ) : (
        <h2>You are Not Eligible</h2>
      )}

      {/* 3. Logical AND */}
      {isStudent && <h2>You are a Student</h2>}
    </div>
  );
}

export default App;