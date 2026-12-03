import { createSlice } from "@reduxjs/toolkit";

// Users and the logged-in user are kept in localStorage so they survive a page refresh.
// NOTE: this is a front-end practice app — passwords are stored in plain text in the browser.
// A real app must hash passwords on a server and never keep them in localStorage.
const STORAGE_KEY = "um_state"

const loadSaved = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
        return saved || {}
    } catch {
        return {}
    }
}

export const saveUserState = (state) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            users: state.users,
            currentUserId: state.currentUserId
        }))
    } catch {
        // storage unavailable — ignore
    }
}

const saved = loadSaved()

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

export const appSlice = createSlice({
    name: "appSlice",
    initialState: {
        firstname: "kolawole",
        lastname: "",
        friends: ["kola", "umar", "doyin"],
        count: 10,

        // user management
        users: saved.users || [],
        currentUserId: saved.currentUserId || null
    },
    reducers: {
        increaseCount: (state) => {
            state.count++
        },

        reduceCount: (state) => {
            state.count -= 2
        },

        increaseCountBy: (state, actions) => {
            state.count = state.count + actions.payload
        },

        addfriends: (state, actions) => {
            state.friends.push(actions.payload)
        },

        

        addUser: (state, actions) => {
            state.users.push({
                id: newId(),
                role: "Member",
                createdAt: new Date().toISOString(),
                ...actions.payload
            })
        },

        updateUser: (state, actions) => {
            const { id, ...changes } = actions.payload
            const user = state.users.find(u => u.id === id)
            if (user) Object.assign(user, changes)
        },

        deleteUser: (state, actions) => {
            state.users = state.users.filter(u => u.id !== actions.payload)
            if (state.currentUserId === actions.payload) state.currentUserId = null
        },

        loginUser: (state, actions) => {
            state.currentUserId = actions.payload
        },

        logoutUser: (state) => {
            state.currentUserId = null
        }
    }
})
export default appSlice.reducer;
export const { increaseCount, increaseCountBy, addfriends } = appSlice.actions
export const { reduceCount } = appSlice.actions
export const { registerUser, addUser, updateUser, deleteUser, loginUser, logoutUser } = appSlice.actions
