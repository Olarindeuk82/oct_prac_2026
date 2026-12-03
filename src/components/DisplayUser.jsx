import React, { useState } from 'react'

const DisplayUser = ({allUsers , editUser, deleteUser}) => {
    const [clickedIndex, setclickedIndex] = useState(null)
    const [firstname, setfirstname] = useState("")
    const [lastname, setlastname] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
      

  return (
    <div>
         <div className="d-flex gap-2">
        {allUsers.map((user, index) => (
          <div className="card" style={{ width: "18rem" }} key={index}>
            <div className="card-body">
              <h5 className="card-title">{user.firstname + "" + user.lastname}</h5>
              <h6 className="card-subtitle mb-2 text-body-secondary">{user.email}</h6>
              <div>
                <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={()=>setclickedIndex(index)}>Edit</button>
                <button className="btn btn-dark" onClick={() => deleteUser(index)}>delete</button>
              </div>
            </div>
          </div>
        ))}
      </div> <br />

        


<div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body">
      <input type="text" placeholder="First Name" onChange={(e) => setfirstname(e.target.value)} />
      <input type="text" placeholder="Last Name" onChange={(e) => setlastname(e.target.value)} />
      <input type="text" placeholder="email" onChange={(e) => setemail(e.target.value)} />
      <input type="text" placeholder="Password" onChange={(e) => setpassword(e.target.value)} />
      

      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" className="btn btn-primary"data-bs-dismiss="modal" onClick={()=>editUser(clickedIndex, {firstname, lastname, email, password})}>Save changes</button>
        
      </div>
    </div>
  </div>
</div>

    </div>
  )
}

export default DisplayUser