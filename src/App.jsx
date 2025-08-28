import { useState } from 'react'
import './App.css'
import { OnofSample } from "./Components/OnofSample";
import { MultiTypeComponent } from './Components/MultiTypeComponent';
import { FunctionSample } from './Components/FunctionSample';

function App() {
  // const [count, setCount] = useState(0)

  function handleClick() {
    alert("Handle Click");
  }

  return (
    <>
      <p>Appjssdcessdcsdx</p>
      <OnofSample color="green" />
      <MultiTypeComponent name="Hello" />
      <MultiTypeComponent age={56} />
      <MultiTypeComponent value={true} />
      {/* Function Sample */}
      <FunctionSample handleclick={handleClick} />
    </>
  )
}


export default App
