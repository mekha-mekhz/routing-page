import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Navbar() {
    return (
        <div>
            <nav className="bg-gray-900 text-white px-6 py-4 flex gap-6 shadow-lg">
                <Link to="/home" className="hover:text-blue-400 font-semibold">HOME</Link>
                <Link to="/about" className="hover:text-blue-400 font-semibold">ABOUT</Link>
                <Link to="/user" className="hover:text-blue-400 font-semibold">USER</Link>

            </nav>
            <div className="p-6">
                <Outlet />
            </div>
        </div>
    )
}

export default Navbar
