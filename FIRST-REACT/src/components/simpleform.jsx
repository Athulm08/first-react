import React, { useState } from 'react';

const Simpleform = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
    console.log("Name:", name);
    console.log("Email:", email);
  };

  return (
    <div>
      <h1><b>Simple React Form</b></h1>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        /><br /><br />

        <label>Email:</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        /><br /><br />

        <button type="submit">Submit</button>
      </form>

      <h2>Your name is: {name}</h2>
      <h2>Your email is: {email}</h2>
    </div>
  );
};

export default Simpleform;
