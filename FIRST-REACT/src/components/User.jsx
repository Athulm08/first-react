import axios from 'axios';
import React, { useState, useEffect } from 'react';

const User = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');

        if (response.status === 200) {
          setUsers(response.data);
        }
      } catch (error) {
        setError(error.message);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <div className="text-red-500 text-center text-xl pt-5">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-500 to-indigo-600 p-10">
      <h2 className="text-4xl font-extrabold text-white text-center mb-10 drop-shadow-lg">
        User List
      </h2>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user) => (
          <li
            key={user.id}
            className="backdrop-blur-xl bg-white/20 border border-white/30 shadow-xl rounded-2xl p-6 
                       text-white hover:scale-105 transform transition duration-300"
          >
            <h3 className="text-2xl font-bold mb-2">{user.name}</h3>
            <p className="text-lg text-gray-200">{user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default User;
