import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [count, setCount] = useState(7)
      
  const increase=()=>{
    if(count<20)
       setCount(count+1)
    else return 
  } 
  
const decrease=()=>{
      if(count>0)
       setCount(count-1)
      else return
  } 

  return (
    <>
    <h1>My name is Ashutosh Sahu</h1>
    <h2>count is {count}</h2>
    <br />
    <button
    onClick={increase}
    >Increase</button>
    <br />
    <button
    onClick={decrease}
    >Decrease</button>

    </>
  )
}

export default App
