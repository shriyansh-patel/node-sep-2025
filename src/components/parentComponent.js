import React,{useState} from 'react'
import ChildComponent from './childComponent';
export const ParentComponent = () => {
const [data,setData]=  useState("");

const handleData=(ChildData)=>{
  setData(ChildData);
}
  return (
   <>
      <div>parentComponent</div>
    <div>
    <ChildComponent onData={handleData}/>
    <div>Data from child: {data}</div>
    </div>
   </>
  )
}
