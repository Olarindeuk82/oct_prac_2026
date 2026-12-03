import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { logoutUser } from "../redux/appSlice"

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [open, setopen] = useState(false)
  const currentUser = useSelector(state => state.users.find(u => u.id === state.currentUserId))

  const close = () => setopen(false)
  const logout = () => {
    dispatch(logoutUser())
    close()
    navigate("/login")
  }

  return (
    <nav className="um-nav">
      <div className="um-nav-inner">
        <Link to="/" className="um-brand" onClick={close}>
          <span className="um-brand-mark" aria-hidden="true"></span>
          UserHub
        </Link>

        <button
          className="um-nav-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setopen(!open)}
        >
          <span></span><span></span>
        </button>

        <div className={`um-nav-menu ${open ? "open" : ""}`}>
          <ul className="um-nav-links">
            <li><NavLink to="/" end onClick={close}>Home</NavLink></li>
            {currentUser && <li><NavLink to="/users" onClick={close}>Users</NavLink></li>}
            <li><NavLink to="/sp-contact" onClick={close}>Contact</NavLink></li>
          </ul>

          <div className="um-nav-actions">
            {currentUser ? (
              <>
                <span className="um-nav-user">
                  <span className="um-avatar um-avatar-sm">{(currentUser.firstname[0] + currentUser.lastname[0]).toUpperCase()}</span>
                  {currentUser.firstname}
                </span>
                <button className="um-btn um-btn-light um-btn-sm" onClick={logout}>Log out</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="um-nav-plain" onClick={close}>Log in</NavLink>
                <Link to="/register" className="um-btn um-btn-dark um-btn-sm" onClick={close}>Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
