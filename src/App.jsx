import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PhoneDetection from './Components/PhoneDetect'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PhoneDetection></PhoneDetection>
    </>
  )
}

export default App
