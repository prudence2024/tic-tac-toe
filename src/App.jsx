import { useState } from 'react'
import awesomeLogo from './assets/awesome.svg'
import prudenceLogo from '/prudence.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='logo-links'>
        <a href="https://vite.dev" target="_blank">
          <img src={prudenceLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={awesomeLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Prudence + Awesome</h1>
      <div className="card">
        <button className='button' onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App
