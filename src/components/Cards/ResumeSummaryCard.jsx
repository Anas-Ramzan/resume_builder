"use client"

import { useEffect, useState } from "react"
import { getLightColorFromImage } from "../../utils/helper"

const ResumeSummaryCard = ({ imgUrl, title, lastUpdated, onSelect }) => {
  const [bgColor, setBgColor] = useState("#ffffff")
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    if (imgUrl && !imageError) {
      getLightColorFromImage(imgUrl)
        .then((color) => {
          setBgColor(color)
        })
        .catch((err) => {
          console.error("Error getting color from image:", err)
          setBgColor("#ffffff")
        })
    }
  }, [imgUrl, imageError])

  const handleClick = (e) => {
    e.preventDefault()
    if (onSelect && typeof onSelect === "function") {
      onSelect()
    }
  }

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <div
      className="h-[300px] flex flex-col items-center justify-between bg-white rounded-lg border border-gray-200 hover:border-purple-300 overflow-hidden cursor-pointer transition-all hover:shadow-md"
      style={{ backgroundColor: bgColor || "#ffffff" }}
      onClick={handleClick}
    >
      <div className="p-4 w-full h-[200px] flex items-center justify-center">
        {imgUrl && !imageError ? (
          <img
            src={imgUrl || "/placeholder.svg"}
            alt={title || "Resume thumbnail"}
            className="w-full h-full object-contain rounded"
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-gray-100 rounded flex items-center justify-center text-gray-400">
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="mt-2 text-sm">No Preview</p>
            </div>
          </div>
        )}
      </div>

      <div className="w-full bg-white px-4 py-3 border-t">
        <h5 className="text-sm font-medium truncate overflow-hidden whitespace-nowrap">{title || "Untitled Resume"}</h5>
        <p className="text-xs font-medium text-gray-500 mt-0.5">Last Updated: {lastUpdated || "Unknown"}</p>
      </div>
    </div>
  )
}

export default ResumeSummaryCard
