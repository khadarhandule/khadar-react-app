import React from "react";

function User(props) {
  return <li>{props.name}</li>;
}

function UserList() {
  const users = ["Khadar", "Amina", "Hassan","mohamed"];

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user, index) => (
          <User key={index} name={user} />
        ))}
      </ul>
    </div>
  );
}

export default UserList;
