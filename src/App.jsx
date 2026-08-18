import { useState } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import { Route, Routes } from 'react-router-dom'
import MemeVault from './component/MemeVault'
import MemeStudio from './component/MemeStudio'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<MemeVault/>}/>
      <Route path='/meme-studio' element={<MemeStudio/>}/>
      <Route/>
    </Routes>
   </>
  )
}

export default App
