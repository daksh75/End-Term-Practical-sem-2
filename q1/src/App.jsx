import React, { useState } from 'react';

const NamePreview = () => {
  
  const [name, setName] = useState('');

  
  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>RealTime Name Display</h2>
      
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
        style={{ padding: '8px', fontSize: '16px' }}
      />

      <div style={{ marginTop: '20px' }}>
        <strong>Current Output:</strong>
        <p>{name ? name : "type here "}</p>
      </div>
    </div>
  );
};

export default NamePreview;