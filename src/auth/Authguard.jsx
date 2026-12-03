import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Cookies from 'universal-cookie'


const cookies = new Cookies()
const Authguard = ({redirectPath="/login", children}) => {
  const token = cookies.get("token")
    if(!token ){
    return<Navigate to= {redirectPath} replace/>
  }else{
    return children?children:<Outlet/>
  }
}

export default Authguard