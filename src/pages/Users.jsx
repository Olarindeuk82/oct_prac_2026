import React, { useCallback, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser, deleteUser, updateUser } from '../redux/appSlice'
import UserFormModal from '../components/UserFormModal'

const initials = (u) => `${u.firstname?.[0] || ""}${u.lastname?.[0] || ""}`.toUpperCase()
const formatDate = (iso) => iso ? new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "—"

const Users = () => {
    const dispatch = useDispatch()
    const users = useSelector(state => state.users)
    const currentUserId = useSelector(state => state.currentUserId)

    const [query, setquery] = useState("")
    const [roleFilter, setroleFilter] = useState("All")
    const [modalOpen, setmodalOpen] = useState(false)
    const [editing, setediting] = useState(null)
    const [confirmId, setconfirmId] = useState(null)

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase()
        return users.filter(u => {
            const matchesText = !q || `${u.firstname} ${u.lastname} ${u.email}`.toLowerCase().includes(q)
            const matchesRole = roleFilter === "All" || u.role === roleFilter
            return matchesText && matchesRole
        })
    }, [users, query, roleFilter])

    const admins = users.filter(u => u.role === "Admin").length

    const openAdd = () => { setediting(null); setmodalOpen(true) }
    const openEdit = (user) => { setediting(user); setmodalOpen(true) }
    const closeModal = useCallback(() => setmodalOpen(false), [])

    const handleSave = (values) => {
        if (editing) dispatch(updateUser({ id: editing.id, ...values }))
        else dispatch(addUser(values))
        setmodalOpen(false)
    }

    const confirmUser = users.find(u => u.id === confirmId)

    return (
        <div className="um-page um-page-top">
            <div className="container" style={{ maxWidth: "1040px" }}>

                {/* header */}
                <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
                    <div>
                        <p className="um-eyebrow mb-1">Dashboard</p>
                        <h2 className="um-title m-0">Users</h2>
                    </div>
                    <button className="um-btn um-btn-dark" onClick={openAdd}>+ Add user</button>
                </div>

                {/* stats */}
                <div className="um-stats mb-4">
                    <div className="um-stat"><span className="um-stat-num">{users.length}</span><span className="um-stat-label">Total users</span></div>
                    <div className="um-stat"><span className="um-stat-num">{admins}</span><span className="um-stat-label">Admins</span></div>
                    <div className="um-stat"><span className="um-stat-num">{users.length - admins}</span><span className="um-stat-label">Members</span></div>
                </div>

                {/* toolbar */}
                <div className="um-card">
                    <div className="um-toolbar">
                        <input
                            type="search"
                            className="um-input um-search"
                            placeholder="Search by name or email"
                            aria-label="Search users"
                            value={query}
                            onChange={(e) => setquery(e.target.value)}
                        />
                        <div className="um-segment" role="group" aria-label="Filter by role">
                            {["All", "Admin", "Member"].map(r => (
                                <button key={r} type="button" className={roleFilter === r ? "active" : ""} onClick={() => setroleFilter(r)}>{r}</button>
                            ))}
                        </div>
                    </div>

                    {/* table */}
                    {filtered.length === 0 ? (
                        <div className="um-empty">
                            <p className="mb-1 fw-semibold">{users.length === 0 ? "No users yet" : "No users match your search"}</p>
                            <p className="um-muted mb-3">{users.length === 0 ? "Add the first user to get started." : "Try a different name, email or role."}</p>
                            {users.length === 0 && <button className="um-btn um-btn-light" onClick={openAdd}>Add user</button>}
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="um-table">
                                <thead>
                                    <tr>
                                        <th>User</th>
                                        <th>Role</th>
                                        <th className="d-none d-md-table-cell">Joined</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(user => (
                                        <tr key={user.id}>
                                            <td>
                                                <div className="d-flex align-items-center gap-3">
                                                    <span className="um-avatar">{initials(user)}</span>
                                                    <div className="um-user-cell">
                                                        <span className="fw-semibold">
                                                            {user.firstname} {user.lastname}
                                                            {user.id === currentUserId && <span className="um-you">You</span>}
                                                        </span>
                                                        <span className="um-muted">{user.email}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td><span className={`um-badge ${user.role === "Admin" ? "um-badge-solid" : ""}`}>{user.role}</span></td>
                                            <td className="d-none d-md-table-cell um-muted">{formatDate(user.createdAt)}</td>
                                            <td className="text-end">
                                                <div className="d-inline-flex gap-2">
                                                    <button className="um-btn um-btn-light um-btn-sm" onClick={() => openEdit(user)}>Edit</button>
                                                    <button
                                                        className="um-btn um-btn-outline um-btn-sm"
                                                        onClick={() => setconfirmId(user.id)}
                                                        disabled={user.id === currentUserId}
                                                        title={user.id === currentUserId ? "You can't delete your own account while logged in" : undefined}
                                                    >Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            <UserFormModal open={modalOpen} user={editing} users={users} onClose={closeModal} onSave={handleSave} />

            {/* delete confirmation */}
            {confirmUser && (
                <div className="um-overlay" onMouseDown={() => setconfirmId(null)}>
                    <div className="um-modal um-modal-sm" role="alertdialog" aria-modal="true" onMouseDown={(e) => e.stopPropagation()}>
                        <h5 className="mb-2">Delete user?</h5>
                        <p className="um-muted mb-4">
                            {confirmUser.firstname} {confirmUser.lastname} ({confirmUser.email}) will be removed. This can't be undone.
                        </p>
                        <div className="d-flex gap-2 justify-content-end">
                            <button className="um-btn um-btn-light" onClick={() => setconfirmId(null)}>Cancel</button>
                            <button className="um-btn um-btn-dark" onClick={() => { dispatch(deleteUser(confirmUser.id)); setconfirmId(null) }}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Users
