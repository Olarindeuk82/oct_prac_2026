import React, { useEffect, useState } from 'react'

const Effectt = () => {
    const [number, setnumber] = useState(0)
    const [name, setname] = useState("pam")
    const [food, setfood] = useState("rice")

   useEffect(()=>{
    console.log("use effect ran");
    
   }, [number, name, food])
    
  return (
    <div>
        <div className='d-flex, gap-4, border-1'>
              <button className='btn btn-danger' onClick={()=>setnumber(number+1)}>
            <h1>{number}</h1>
        </button>

        <button className='btn btn-danger' onClick={()=>setname("kolawole+1")}>
            <h1>{name}</h1>
        </button>
        <button className='btn btn-danger' onClick={()=>setfood("ewa")}>
            <h1>{food}</h1>
        </button>
        </div>
      
    </div>
  )
}

export default Effectt