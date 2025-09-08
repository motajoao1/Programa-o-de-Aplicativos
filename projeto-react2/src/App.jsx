import { useState } from 'react'
import './App.css'
import InfoCliente from './components/infocliente'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <InfoCliente />
    </>
  )
}

export default App
