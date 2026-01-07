import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Screen1 from './Screen1';
import Screen2 from './Screen2';
import Screen3 from './Screen3';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Screen1 />} />
      <Route path="/screen2" element={<Screen2 />} />
      <Route path="/screen3" element={<Screen3 />} />
    </Routes>
  );
}

export default App;
