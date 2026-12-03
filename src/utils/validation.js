import * as yup from "yup"

// Same rules as src/pages/Formikk.jsx, shared by Register and the Users page
export const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

export const registerSchema = yup.object({
    firstname: yup.string().min(3, "Minimum of three characters").required("Firstname is required"),
    lastname: yup.string().min(3, "Minimum of three characters").required("Lastname is required"),
    email: yup.string().email("invalid email address").required("Email is required"),
    password: yup.string().required("Password is required").matches(PASSWORD_RULE, "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character")
})

export const loginSchema = yup.object({
    email: yup.string().email("invalid email address").required("Email is required"),
    password: yup.string().required("Password is required")
})
