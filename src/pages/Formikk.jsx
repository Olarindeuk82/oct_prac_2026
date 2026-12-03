import { useFormik } from 'formik'
import React from 'react'
import * as yup from "yup"
const Formikk = () => {
    const formik = useFormik({
        initialValues: {
            firstname: "",
            lastname: "",
            email: "",
            password: ""
        },
        onSubmit: () => {
            console.log(formik.values);

        },
        validationSchema: yup.object({
            firstname: yup.string().min(3, "Minimum of three characters").required("Firstname is required"),
            lastname: yup.string().min(3, "Minimum of three characters").required("Lastname is required"),
            email: yup.string().email("invalid email address").required("Email is required"),
            password: yup.string().required("Password is required").matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character")
        })

    })
    // console.log(formik.values);
    console.log(formik.errors);


    return (
        
        <div className="container mt-5 " style={{ maxWidth: "400px" }}>

            {/* white card holding the form */}
            <div className="card p-4 shadow">

                <h3 className="text-center mb-4">Sign Up</h3>

                
                <form onSubmit={formik.handleSubmit}>

                    {/* FOR FIRST NAME */}
                    <div className="mb-3">
                        <input
                            type="text"
                            name="firstname"
                            placeholder="First name"
                            className="form-control"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {/* Show the error only after the user has clicked into this box */}
                        {formik.touched.firstname && (
                            <small className="text-danger">{formik.errors.firstname}</small>
                        )}
                    </div>

                    {/* LAST NAME */}
                    <div className="mb-3">
                        <input
                            type="text"
                            name="lastname"
                            placeholder="Last name"
                            className="form-control"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.lastname && (
                            <small className="text-danger">{formik.errors.lastname}</small>
                        )}
                    </div>

                    {/* EMAIL */}
                    <div className="mb-3">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="form-control"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.email && (
                            <small className="text-danger">{formik.errors.email}</small>
                        )}
                    </div>

                    {/* PASSWORD */}
                    <div className="mb-3">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="form-control"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.password && (
                            <small className="text-danger">{formik.errors.password}</small>
                        )}
                    </div>

                    {/* SUBMIT BUTTON (full width, blue) */}
                    <button type="submit" className="btn btn-primary w-100">
                        Submit
                    </button>

                </form>
            </div>
        </div>
    );
}

export default Formikk