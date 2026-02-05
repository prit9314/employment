import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Insert from './Components/Insert'
import Update from './Components/Update'
import Read from './Components/Read'


const App = () => {
  return (
    <>
      <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/insert' element={<Insert/>}/>
            <Route path='/update/:id' element={<Update/>} />
            <Route path='/read/:id' element={<Read/>} />
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App