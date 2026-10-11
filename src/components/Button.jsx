

const Button = () => {
    let myName= "sade"
    const shoutMe=(namee)=>{
        alert(`I was clicked, ${namee}`)
    }
  return (
    <button className="btn btn-dark" onClick={()=>shoutMe("today")}> Click me to alert {myName}</button>
  )
}

export default Button