// import React, { useState } from 'react'
// import Button from './components/Button'
// import Navbar from './components/Navbar'
// import Main from './components/Main'
// import More from './components/More'
// import Card from './components/card'
// import AddUser from './components/AddUser'
// import DisplayUser from './components/DisplayUser'

// const App = () => {
//   const [num, setnum] = useState(90)
//   const [name, setfirst] = useState("Umar");
//   const [allUsers, setallUsers] = useState([]);
//   // const [clickedIndex, setclickedIndex] = useState(null)


//   // const handleChange = (event) => {
//   //   setFirstname(event.target.value);
//   // props{parents-to child} a phenominon in react where data is passed,it can be an aray or object and is only passed from parents to child

//   //   console.log("sade")
//   // console.log

//   // }

//   const SubmitUser = (User) => {
//     // let User = {
//     //   firstname, lastname, email, password
//     // }

//     setallUsers([...allUsers, User])
//     console.log(User)
//     let fruits = ["apple", "banana", "orange", "grape", "kiwi"];
//     let copiedFruits = [...fruits]
//     console.log(copiedFruits)
//   }
//   const deleteUser = (index) => {
//     let copiedUsers = [...allUsers]
//     copiedUsers.splice(index, 1)
//     setallUsers(copiedUsers)
//   }
//   const editUser = (index, user) => {
//     const copyAllUsers = [...allUsers]
//     copyAllUsers.splice(index, 1, user)
//     setallUsers(copyAllUsers)
//   }
//   const testt = () => {
//     alert("i am working")
//   }
//   const inc = () => {
//     setnum(num + 1)
//   }

//   const dec = () => {
//     setnum(num - 1)
//   }
//   const changeName = () => {
//     setfirst("Bolu")
//     setfirst("ade")
//     setfirst("tolu")
//     setfirst("tobi")

//   }

//   // const designForBox={width:"100px", height:"100px", backgroundColor:"red"}

//   return (
//     <>

//       {/* <Navbar/>
//     <Main/>
//     <More/>
//    */}
//       {/* <Button/> */}
//       {/* <div className="box"></div> <br /> */}

//       {/* <h1 className="text-danger fs-1">I am trust</h1> */}

//       {/* <div style={designForBox}></div> */}

//       {/* <h1>{num}</h1> <button onClick={inc} className="btn btn-dark">increase</button>
//     <button onClick={dec} className="btn btn-primary">decrease</button>
//     <h1>{name}</h1>
//     <button onClick={changeName} className="btn btn-dark">Change Name</button> */}


//       {/* <Button title="pilot" color="btn-success" func={testt} />
//       <Button title="click" color="btn-danger" />
//       <Button title="point" color="btn-dark" />

//       <Card image={false} imagesrc="" title="card title" />
//       <Card image={true} imagesrc="" title="card title" /> */}

//       <AddUser submitUser={SubmitUser} />
//       <DisplayUser allUsers={allUsers} deleteUser={deleteUser} editUser={editUser} />

//     </>

//   )
// }

// export default App(class)
import React from 'react'
import Home from './pages/Home'
import { Navigate, Route, Routes } from 'react-router-dom'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import Profile from './pages/Profile'
import Effectt from './pages/Effectt'
import MakeRequest from './pages/MakeRequest'
import Formikk from './pages/Formikk'
import Register from './pages/Register'
import Login from './pages/Login'
import Users from './pages/Users'
import ProtectedRoute from './components/ProtectedRoute'
import Authguard from './auth/Authguard'
import Cookies from 'universal-cookie'

const App = () => {
  // const cookies = new Cookies();
  // const token = cookies.get("token");

  return (
    <>
      <Navbar />
      <Routes>
        {/* guest only */}
        <Route index element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />

        <Route element={<Authguard/>}>
          <Route path='/sp-contact' element={<Contact />} />
          <Route path='/effectt' element={<Effectt />} />
          <Route path='/makerequest' element={<MakeRequest />} />
          <Route path='/formikk' element={<Formikk />} />
          <Route path='/users' element={<ProtectedRoute><Users /></ProtectedRoute>} />

          {/* programmatic redirection */}
          <Route path='/contact' element={<Navigate to={"/sp-contact"} />} />
          <Route path='/profile/:username' element={<Profile />} />
        </Route>

        {/* {nested route or children route} */}
        {/* wild card routing */}
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
