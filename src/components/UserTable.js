import React from "react";
import UserRow from "./UserRow";
import "./UserTable.css";

function UserTable() {

  const users = [
    { id: 1, name: "John", email: "john@gmail.com" },
    { id: 2, name: "Sara", email: "sara@gmail.com" },
    { id: 3, name: "David", email: "david@gmail.com" }
  ];

  return (
    <div className="table-container">

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default UserTable;