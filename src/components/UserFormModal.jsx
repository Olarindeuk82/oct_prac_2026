import { useFormik } from 'formik'
import React, { useEffect } from 'react'
import { registerSchema } from '../utils/validation'

// Add / edit form — same Formik + yup pattern as Formikk.jsx, inside a modal
const UserFormModal = ({ open, user, users, onClose, onSave }) => {
    const isEdit = Boolean(user)

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            firstname: user?.firstname || "",
            lastname: user?.lastname || "",
            email: user?.email || "",
            password: user?.password || "",
            role: user?.role || "Member"
        },
        onSubmit: (values, { setFieldError }) => {
            const taken = users.some(
                u => u.email.toLowerCase() === values.email.toLowerCase() && u.id !== user?.id
            )
            if (taken) {
                setFieldError("email", "Another user already has this email")
                return
            }
            onSave(values)
        },
        validationSchema: registerSchema
    })

    // close on Escape
    useEffect(() => {
        if (!open) return
        const onKey = (e) => e.key === "Escape" && onClose()
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open, onClose])

    useEffect(() => {
        if (!open) formik.resetForm()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open])

    if (!open) return null

    const field = (name, label, type = "text") => (
        <div className="mb-3">
            <label htmlFor={`m-${name}`} className="um-label">{label}</label>
            <input
                id={`m-${name}`}
                type={type}
                name={name}
                placeholder={label}
                className={`um-input ${formik.touched[name] && formik.errors[name] ? "is-invalid" : ""}`}
                value={formik.values[name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
            />
            {formik.touched[name] && (
                <small className="um-error">{formik.errors[name]}</small>
            )}
        </div>
    )

    return (
        <div className="um-overlay" onMouseDown={onClose}>
            <div className="um-modal" role="dialog" aria-modal="true" aria-labelledby="um-modal-title" onMouseDown={(e) => e.stopPropagation()}>
                <div className="um-modal-head">
                    <h5 id="um-modal-title" className="m-0">{isEdit ? "Edit user" : "Add user"}</h5>
                    <button type="button" className="um-icon-btn" onClick={onClose} aria-label="Close">×</button>
                </div>

                <form onSubmit={formik.handleSubmit} noValidate>
                    <div className="row g-0 gap-0">
                        <div className="col-12 col-sm-6 pe-sm-2">{field("firstname", "First name")}</div>
                        <div className="col-12 col-sm-6 ps-sm-2">{field("lastname", "Last name")}</div>
                    </div>
                    {field("email", "Email", "email")}
                    {field("password", "Password", "password")}

                    <div className="mb-4">
                        <label htmlFor="m-role" className="um-label">Role</label>
                        <select id="m-role" name="role" className="um-input" value={formik.values.role} onChange={formik.handleChange}>
                            <option>Member</option>
                            <option>Admin</option>
                        </select>
                    </div>

                    <div className="d-flex gap-2 justify-content-end">
                        <button type="button" className="um-btn um-btn-light" onClick={onClose}>Cancel</button>
                        <button type="submit" className="um-btn um-btn-dark">{isEdit ? "Save changes" : "Add user"}</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default UserFormModal
