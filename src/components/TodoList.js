import React,{useEffect, useState} from 'react'

const TodoList = () => {
   const[user,setUser]=useState();
   const[data,setData]=useState([{
    id:1,
    task:"Learn React" , 
        completed:true
   }]);

    const handleChange=(e)=>{
        // Handle input 
        const value= e.target.value;
        setUser(value);

    }
    const handleSubmit=()=>{
        // Handle todo submission
        console.log("Todo Added:",user);
    }

//  useEffect(()=>{
//     // Side effects if any
//     const Fake
//  },[])
  return (
   <>
    <div>TodoList</div>
    <input type="text" placeholder='Add todo' value={user} name="user" onChange={handleChange}/>
    <button onClick={handleSubmit}>Add Todo</button>
<ul>
    {data.map((item)=>(
        <li key={item.id}>  
        </li>
    ))}
</ul>
   </>
  )
}

export default TodoList