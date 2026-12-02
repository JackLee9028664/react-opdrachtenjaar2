import { useState, useEffect } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Movielist from './components/Movielist'
function App() {
const [Count, setCount] = useState(0)



useEffect(() => {
  setCount(Count + 1);
}, [Count]);

  return (
    <>
      <Navbar/>
      <h1>hallo world</h1>
    <Movielist/>
    <h2>{Count}</h2>
    </>
  )
}

export default App
