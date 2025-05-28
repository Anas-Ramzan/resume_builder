"use client"
import { LuSparkles } from "react-icons/lu"

const WriteWithAIButton = ({ onClick, small = false }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1 text-purple-600 hover:text-purple-800 ${small ? "text-xs" : "text-sm"}`}
    >
      <LuSparkles size={small ? 14 : 16} />
      {small ? "AI" : "Write with AI"}
    </button>
  )
}

export default WriteWithAIButton
