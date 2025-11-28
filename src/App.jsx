import React from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Mainpage from './shoppingfolder/pages/Mainpage'
import MenPage from './shoppingfolder/pages/MenPage'
import WomenPage from './shoppingfolder/pages/WomenPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/men" element={<MenPage />} />
        <Route path="/women" element={<WomenPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
