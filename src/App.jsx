import { useState } from 'react'
import Form from './components/Form'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>Full Name Display</h1>
     <Form />
    </>
  )
}

export default App
