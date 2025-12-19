import React from 'react'
import { useEffect, useState } from 'react'

const ChildCom = () => {
    // create a state for our life-cycle
    const [count, setCount] =useState(0);

    useEffect(() => {
        console.log("componentMount");

        return () => {
            console.log("componentUnmounted");
        }
    })

    // ..........(2)...changing the component or UPDATE
    useEffect(() => {
       ;
        console.log("componentUpdate");
    },[count])
    // useEffect(() => {
    //     console.log("componentUpdate");
    // })

  return (
    <div>
        <h1>{count} </h1>
        <button style={{backgroundColor: "green"}} onClick={() => {setCount(count + 1)}}>Click to count</button>
    </div>
  )
}

export default ChildCom