import { useFormik } from 'formik'
import axios from 'axios'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { loginUser } from '../redux/appSlice'
import { loginSchema } from '../utils/validation'
import { jwtDecode } from 'jwt-decode'
import Cookies from 'universal-cookie'

const Login = () => {
    const cookies = new Cookies()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const location = useLocation()
    const users = useSelector(state => state.users)
    const justRegistered = location.state?.registered

    const formik = useFormik({
        initialValues: {
            email: justRegistered || "",
            password: ""
        },
        onSubmit: async (values) => {
            let body = { email: values.email, password: values.password };
            try {
                let response = await axios.post(`${import.meta.env.VITE_BASE_URL}/login`, body)
                console.log(response);
                if (response.status == 200) {
                    localStorage.setItem("token", response.data.data.token)
                    alert("Account login successfully")
                    const token = response.data.data.token
                    const tokenInfo = await jwtDecode(token)
                    cookies.set("token", token ,{expires:new Date(tokenInfo.exp*1000)})
                    navigate("/makerequest")
                }
            } catch (error) {
                console.log(error);
                alert("Error logging in user!")
            }
        },
        validationSchema: loginSchema
    })

    return (

        <div className="um-page">
            <div className="container" style={{ maxWidth: "400px" }}>

                {/* card holding the form */}
                <div className="um-card p-4">

                    <p className="um-eyebrow text-center">User Management</p>
                    <h3 className="um-title text-center mb-4">Log In</h3>

                    {justRegistered && !formik.status && (
                        <div className="um-notice mb-3">Account created. Log in to continue.</div>
                    )}
                    {formik.status && (
                        <div className="um-notice um-notice-error mb-3">{formik.status}</div>
                    )}

                    <form onSubmit={formik.handleSubmit} noValidate>

                        {/* EMAIL */}
                        <div className="mb-3">
                            <label htmlFor="email" className="um-label">Email</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Email"
                                className={`um-input ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`}
                                value={formik.values.email}
                                onChange={(e) => { formik.setStatus(undefined); formik.handleChange(e) }}
                                onBlur={formik.handleBlur}
                            />
                            {/* Show the error only after the user has clicked into this box */}
                            {formik.touched.email && (
                                <small className="um-error">{formik.errors.email}</small>
                            )}
                        </div>

                        {/* PASSWORD */}
                        <div className="mb-4">
                            <label htmlFor="password" className="um-label">Password</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                placeholder="Password"
                                className={`um-input ${formik.touched.password && formik.errors.password ? "is-invalid" : ""}`}
                                value={formik.values.password}
                                onChange={(e) => { formik.setStatus(undefined); formik.handleChange(e) }}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.password && (
                                <small className="um-error">{formik.errors.password}</small>
                            )}
                        </div>

                        {/* SUBMIT BUTTON (full width, black) */}
                        <button type="submit" className="um-btn um-btn-dark w-100">
                            Log in
                        </button>

                    </form>

                    <p className="um-muted text-center mt-4 mb-0">
                        New here? <Link to="/register" className="um-link">Create an account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login
