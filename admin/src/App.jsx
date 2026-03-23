import React from 'react'
import Navbar from './components/navBar/Navbar'
import Sidebar from './components/sidebar/Sidebar'
import'./index.css'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Order from './pages/Order/Order'
import { Route ,Routes } from 'react-router-dom'

import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <hr />
      <div className="app-content">
        <Sidebar/>
        <Routes>
          <Route path="/add" element={<Add/>}></Route>
          <Route path="/list" element={<List/>}></Route>
          <Route path="/orders" element={<Order/>}></Route>
        </Routes>
      </div>
      
    </div>
  )
}

export default App