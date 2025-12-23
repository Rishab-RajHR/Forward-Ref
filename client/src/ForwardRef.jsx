import React, { useRef } from 'react'
import ChildForwardRef from './ChildForwardRef'

const ForwardRef = () => {
  let myRef = useRef();
  function updateInput() {
     myRef.current.value = "Alex";
     myRef.current.style.backgroundColor = "aqua";
     myRef.current.style.color = "red";
     myRef.current.focus();
  }
  return (
    <>
      <h2>Forward Ref  in React JS</h2>
      <ChildForwardRef ref={myRef}/>
      <button onClick={() => updateInput()}>Clicked</button>
    </>
  )
}

export default ForwardRef
