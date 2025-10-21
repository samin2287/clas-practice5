import React from 'react'
import { Outlet } from 'react-router'

const index = () => {
  return (
    <div>
      <Navbar/>\

    <Outlet/>
    
    </div>
  )
}

export default index
