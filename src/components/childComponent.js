import React from 'react'

const ChildComponent = ({onData}) => {

const data="data from child component";
const sendData=()=>{
  onData(data); 
}
  return (
    <>
     <div>childComponent</div>
     <button onClick={sendData}>send data to parent</button>
    </>
   
  )
}

export default ChildComponent