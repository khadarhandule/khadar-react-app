import React, { useRef } from "react";

function UncontrolledInput() {
  const nameRef = useRef();

  function handleSubmit(e) {
    e.preventDefault();
    alert("Hello, " + nameRef.current.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Uncontrolled Component</h2>
      <input type="text" ref={nameRef} placeholder="Enter your name" />
      <button type="submit">show Name</button>
    </form>
  );
}

export default UncontrolledInput;
