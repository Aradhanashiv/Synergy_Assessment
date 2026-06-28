import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home'
import UserDetails from './pages/userDetails';

const App = () => {
  return (
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user/:id" element={<UserDetails />} />
    </Routes>
  )
}

export default App