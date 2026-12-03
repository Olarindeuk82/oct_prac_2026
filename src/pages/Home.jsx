import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addfriends, increaseCount, increaseCountBy, reduceCount } from '../redux/appSlice'

const Home = () => {
  const count = useSelector(state=>state.count)
  const dispatch = useDispatch()
  const friends = useSelector(state=>state.friends)
  const firstname = useSelector(state=>state.firstname)
  const [number, setnumber] = useState(0)
  const [friend, setfriend] = useState("")
  return (
    <div>
      <h1>{count}</h1>
      <h1>{friends.join(", ")}</h1>
      <h1>{firstname}</h1>

      <h1>Welcome to the Home Page</h1>
      <input type="number" placeholder='Increase Number' onChange={(e)=>setnumber(e.target.value)}/>
     <input type="text" placeholder='add friend' onChange={(e) => setfriend(e.target.value)} />
      <div className="gap-3">

        <button className='btn btn-dark' onClick={()=>dispatch(increaseCount())}>+</button>
        <button className='btn btn-dark' onClick={()=>dispatch(increaseCountBy(Number(number)))}>+{number}</button>
        <button className='btn btn-dark' onClick={()=>dispatch(addfriends((friend)))}>+{} add friend</button>
         <button className='btn btn-primary' onClick={()=>dispatch(reduceCount())}>-</button>
      </div>
      
      <p style={{ color: 'blue', fontWeight: 'bold' }}>Halaal Income is the best for a perfect home</p>
    </div>
    
  )
}

export default Home
