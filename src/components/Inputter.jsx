import React, { useState } from "react";

function Inputter() {
  const [name, setName] = useState("");

  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>App</h1>
      <input
        type="text"
        placeholder="Type your name"
        value={name}
        onChange={handleChange}
      />
      <h2>{name ?`welcome madam, ${name}! 👋` : "Please enter your name."}</h2>
    </div>
  );
}

export default Inputter;
