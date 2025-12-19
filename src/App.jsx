import React from 'react'
import ChildCom from './ChildCom'
import {useState } from 'react'
import ApiComp from './ApiComp'

const App = () => {
// create a state to help unmount the component
  const [show, setShow]=useState(true)

  // create a function to unmount the component
  const handleShow =() => {
    setShow(!show)
  }

  return (
    <div>
      <button onClick={handleShow} style={{backgroundColor: "red"}}>Unmount component</button>
      {show && <ChildCom />}
      {show && <ApiComp />}
    </div>
  )
}

export default App