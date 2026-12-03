import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'

// Sends logged-out visitors to /login, then back to the page they wanted
const ProtectedRoute = ({ children }) => {
    const currentUserId = useSelector(state => state.currentUserId)
    const location = useLocation()

    if (!currentUserId) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }
    return children
}

export default ProtectedRoute
