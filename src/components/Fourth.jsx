import React, { useState,useEffect } from 'react'

const Fourth = () => {
    // const[x,setX]=useState(100);
    // useEffect(()=>{
    //     setX(200);
    // })
    // const[str,setStr]=useState("My name is Kundana");
    // const[bool,setBool]=useState(true);
    const[a,setA]=useState([1,2,3,4,5,6]);
  return (
    <div>
      {/* <p>{x}</p>
      <p>{str}</p>
      <p>{str.slice(0,5)}</p>
      <p>{JSON.stringify(bool)}</p> */}
      <p>{JSON.stringify(a)}</p>
    </div>
  )
}

export default Fourth
