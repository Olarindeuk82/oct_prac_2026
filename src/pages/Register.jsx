import { useFormik } from 'formik'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../redux/appSlice'
import { registerSchema } from '../utils/validation'
import axios from 'axios'
import Cookies from 'universal-cookie'
import { jwtDecode } from 'jwt-decode'

const Register = () => {
    const cookies = new Cookies()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const users = useSelector(state => state.users)

    const formik = useFormik({
        initialValues: {
            firstname: "",
            lastname: "",
            email: "",
            password: "",
            photo: ""
        },
        onSubmit: async (values, { setFieldError }) => {
            const exists = users.some(u => u.email.toLowerCase() === values.email.toLowerCase())
            if (exists) {
                setFieldError("email", "An account with this email already exists")
                return
            }

            let body = { firstname: values.firstname, lastname: values.lastname, email: values.email, password: values.password, photo: values.photo };
            try{
                let response = await axios.post(`${import.meta.env.VITE_BASE_URL}/register`, body)
                console.log(response);
                if(response.status==201){
                    alert("Account created successfully")
                    const token = response.data.data.token
                    const tokenInfo = await jwtDecode(token)
                    

                    cookies.set("token", token ,{expires:new Date(tokenInfo.exp*1000)})
                    navigate("/makerequest")
                }
               
            } catch(error){
                console.log(error);
                // Show the backend's message (e.g. "Account already exists") if there is one
                alert(error.response?.data?.message || "Error creating user!")
                
            }


        },
        validationSchema: registerSchema
    })

    // Turn the chosen image into a base64 string Cloudinary can accept
    const handlePhoto = (e) => {
        const file = e.target.files[0]
        if (!file) return

        if (!file.type.startsWith("image/")) {
            alert("Please choose an image file")
            e.target.value = ""
            return
        }
        if (file.size > 5 * 1024 * 1024) {
            alert("Image must be under 5MB")
            e.target.value = ""
            return
        }

        const reader = new FileReader()
        reader.onloadend = () => formik.setFieldValue("photo", reader.result)
        reader.readAsDataURL(file)
    }

    return (

        <div className="um-page">
            <div className="container" style={{ maxWidth: "400px" }}>

                {/* card holding the form */}
                <div className="um-card p-4">

                    <p className="um-eyebrow text-center">User Management</p>
                    <h3 className="um-title text-center mb-4">Sign Up</h3>

                    <form onSubmit={formik.handleSubmit} noValidate>

                        {/* FIRST NAME */}
                        <div className="mb-3">
                            <label htmlFor="firstname" className="um-label">First name</label>
                            <input
                                id="firstname"
                                type="text"
                                name="firstname"
                                placeholder="First name"
                                className={`um-input ${formik.touched.firstname && formik.errors.firstname ? "is-invalid" : ""}`}
                                value={formik.values.firstname}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {/* Show the error only after the user has clicked into this box */}
                            {formik.touched.firstname && (
                                <small className="um-error">{formik.errors.firstname}</small>
                            )}
                        </div>

                        {/* LAST NAME */}
                        <div className="mb-3">
                            <label htmlFor="lastname" className="um-label">Last name</label>
                            <input
                                id="lastname"
                                type="text"
                                name="lastname"
                                placeholder="Last name"
                                className={`um-input ${formik.touched.lastname && formik.errors.lastname ? "is-invalid" : ""}`}
                                value={formik.values.lastname}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.lastname && (
                                <small className="um-error">{formik.errors.lastname}</small>
                            )}
                        </div>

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
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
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
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.password && (
                                <small className="um-error">{formik.errors.password}</small>
                            )}
                        </div>

                        {/* PROFILE PHOTO (optional) */}
                        <div className="mb-4">
                            <label htmlFor="photo" className="um-label">Profile photo (optional)</label>
                            <input
                                id="photo"
                                type="file"
                                name="photo"
                                accept="image/*"
                                className="um-input"
                                onChange={handlePhoto}
                            />
                            {formik.values.photo && (
                                <img
                                    src={formik.values.photo}
                                    alt="Preview"
                                    style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover", marginTop: 10, border: "1px solid #ddd" }}
                                />
                            )}
                        </div>

                        {/* SUBMIT BUTTON (full width, black) */}
                        <button type="submit" className="um-btn um-btn-dark w-100" disabled={formik.isSubmitting}>
                            {formik.isSubmitting ? "Creating account..." : "Create account"}
                        </button>

                    </form>

                    <p className="um-muted text-center mt-4 mb-0">
                        Already have an account? <Link to="/login" className="um-link">Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register
