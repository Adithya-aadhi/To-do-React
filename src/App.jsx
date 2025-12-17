import { useState } from 'react'

import './App.css'
import Header from './Header'
import Form from './Form'
import List from './List'
function App() {
  const [char,setChar]=useState([])

  return (
    <div className="container">
      <div className="form-container">
        <Header/>
        <Form setChar={setChar}/>
      </div>
      <List char={char}/>
</div>
  )
}


export default App
