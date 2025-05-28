"use client"

import { useContext } from "react"
import { UserContext } from "../../context/userContext"
import Navbar from "./Navbar"

const DashboardLayout = ({ activeMenu, children }) => {
  const { user } = useContext(UserContext)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeMenu={activeMenu} />
      {user ? (
        <div className="container mx-auto pt-4 pb-4">{children}</div>
      ) : (
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900">Please log in</h2>
            <p className="text-gray-600">You need to be logged in to access this page.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default DashboardLayout
