import React from 'react'
import {Outlet,Link} from 'react-router-dom'
const Layout = () => {
  return (
    <div className='nav_links'>
        <ul className='links'>
            <li>
                <Link to="/">Home</Link>
            </li>
            <li>
                <Link to="/jobs">Jobs</Link>
            </li>
            <li>
                <Link to="/register">Register</Link>
            </li>
            <li>
                <Link to="/login">Login</Link>
            </li>
            <li>
                <Link to="profile">Profile</Link>
            </li>
        </ul>
        <Outlet></Outlet>
    </div>
  )
}

export default Layout