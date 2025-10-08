import { useEffect, useRef, useState } from "react";
import './App.css';

export const Adduser = () => {
  const [users, setUsers] = useState([]);
  const userName = useRef("");
  const userAge = useRef("");
  const userMobile = useRef("");
  const userAdd = useRef("");
  const findedId = useRef(null);
  const [tog, setTog] = useState(true);

  // ===== Simulated GET: Load users from localStorage =====
  const getUsers = () => {
    const data = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(data);
  };

  useEffect(() => {
    getUsers(); // load on mount
  }, []);

  // ===== Simulated POST: Add new user =====
  const addUser = (e) => {
    e.preventDefault();

    if (!userName.current.value || !userAge.current.value || !userMobile.current.value || !userAdd.current.value) {
      alert("Please fill in all fields.");
      return;
    }

    const newUser = {
      id: Date.now(), // simple unique ID
      name: userName.current.value,
      age: userAge.current.value,
      mobile: userMobile.current.value,
      add: userAdd.current.value,
    };

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("User added successfully");
    getUsers();
    resetForm();
  };

  // ===== Fill form for editing =====
  const editUser = (user) => {
    userName.current.value = user.name;
    userAge.current.value = user.age;
    userMobile.current.value = user.mobile;
    userAdd.current.value = user.add;
    findedId.current = user.id;
    setTog(false); // switch to update mode
  };

  // ===== Simulated PUT: Update user =====
  const updateUser = (e) => {
    e.preventDefault();

    const updatedUsers = users.map((user) =>
      user.id === findedId.current
        ? {
            ...user,
            name: userName.current.value,
            age: userAge.current.value,
            mobile: userMobile.current.value,
            add: userAdd.current.value,
          }
        : user
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    alert("User updated successfully");
    getUsers();
    resetForm();
    setTog(true);
    findedId.current = null;
  };

  // ===== Simulated DELETE: Remove user =====
  const deleteUser = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    const updatedUsers = users.filter((user) => user.id !== id);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    alert("User deleted successfully");
    getUsers();
  };

  // ===== Reset form =====
  const resetForm = () => {
    userName.current.value = "";
    userAge.current.value = "";
    userMobile.current.value = "";
    userAdd.current.value = "";
  };

  return (
    <div className="adduser-container">
      <form className="adduser-form">
        <h1 style={{ color: "Highlight" }}>Employee Details</h1>
        <br />
        <div>
          <label>Name</label>
          <input type="text" ref={userName} />
        </div>
        <div>
          <label>Age</label>
          <input type="number" ref={userAge} />
        </div>
        <div>
          <label>Mobile</label>
          <input type="text" ref={userMobile} />
        </div>
        <div>
          <label>Address</label>
          <input type="text" ref={userAdd} />
        </div>

        {tog ? (
          <button type="submit" onClick={addUser}>➕ Add User</button>
        ) : (
          <button type="submit" onClick={updateUser}>✏️ Update User</button>
        )}
      </form>

      <table className="user-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Age</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(users) &&
            users.map((user, i) => (
              <tr key={user.id}>
                <td>{i + 1}</td>
                <td>{user.name}</td>
                <td>{user.mobile}</td>
                <td>{user.age}</td>
                <td>{user.add}</td>
                <td>
                  <button onClick={() => editUser(user)}>Edit</button>
                  <button onClick={() => deleteUser(user.id)}>Delete</button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};
