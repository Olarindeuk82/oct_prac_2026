import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './styles/monochrome.css'
import App from './App.jsx'
import { configureStore } from '@reduxjs/toolkit'
import appSlice, { saveUserState } from './redux/appSlice.js'
import { Provider } from 'react-redux'

export const store = configureStore({
reducer:appSlice
})

// keep users + logged-in user saved between refreshes
store.subscribe(() => saveUserState(store.getState()))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>

    </BrowserRouter>
  </StrictMode>,
)
