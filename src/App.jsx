import React, { useEffect, useState } from 'react';
import axios from "axios";

const App = () => {

  const [name , setName] = useState("");
  const [users , setUsers] = useState([]);

  // get method 

  const getUsers = () => {
    axios.get("http://localhost:3000/users")
    .then(res => {
      setUsers(res.data);
    });
  };``


  // post method 

  const addUser = () => {
    axios.post("http://localhost:3000/users" , {
      name : name 
    })
    .then(res => {
      setUsers(res.data);
      setName("");
    });
  };


  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <h1>Add Users </h1>

      <input type="text" 
      value={name} 
      onChange={(e) => setName(e.target.value)}
      placeholder='enter name '/>

      <button onClick={addUser}>Add </button>


      <h2>All User </h2>

      <ul>
        {users.map((u , i) => (
          <li key={i}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App
