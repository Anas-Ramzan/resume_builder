"use client"

import { useContext } from "react"
import { UserContext } from "../../context/userContext"

const ProfileInfoCard = () => {
  const { user, clearUser } = useContext(UserContext)

  const handleLogout = () => {
    clearUser()
  }

  return (
    user && (
      <div className="flex items-center">
        <img
          src={user.profileImageUrl || "/placeholder.svg"}
          alt=""
          className="w-11 h-11 bg-gray-300 rounded-full mr-3"
        />
        <div>
          <div className="text-[15px] font-bold leading-3">{user.name || ""}</div>
          <button
            className="text-purple-500 text-sm font-semibold cursor-pointer hover:underline"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    )
  )
}

export default ProfileInfoCard
