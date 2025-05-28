"use client"

import { useEffect, useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../../utils/axiosInstance"
import { API_PATHS } from "../../utils/apiPaths"
import { LuCirclePlus } from "react-icons/lu"
import moment from "moment"
import ResumeSummaryCard from "../../components/Cards/ResumeSummaryCard"
import CreateResumeForm from "./CreateResumeForm"
import Modal from "../../components/Modal"
import { UserContext } from "../../context/userContext"

const Dashboard = () => {
  const navigate = useNavigate()
  const { user } = useContext(UserContext)

  const [openCreateModal, setOpenCreateModal] = useState(false)
  const [allResumes, setAllResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      navigate("/")
      return
    }
    fetchAllResumes()
  }, [user, navigate])

  const fetchAllResumes = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL)
      console.log("Fetched resumes:", response.data)
      setAllResumes(response.data || [])
    } catch (error) {
      console.error("Error fetching resumes:", error)
      setError("Failed to load resumes. Please try again.")
      setAllResumes([])
    } finally {
      setLoading(false)
    }
  }

  const handleResumeClick = (resumeId) => {
    if (resumeId) {
      console.log("Navigating to resume:", resumeId)
      navigate(`/resume/${resumeId}`)
    }
  }

  if (!user) {
    return <div>Please log in to access the dashboard.</div>
  }

  return (
    <div className="pt-6 pb-10 px-4 md:px-8">
      {/* <h1 className="text-2xl font-semibold mb-6 text-gray-900">Resume Builder</h1> */}

      {loading ? (
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          <p className="mt-2">Loading your resumes...</p>
        </div>
      ) : error ? (
        <div className="text-center py-10">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md mx-auto">
            <p className="text-red-600">{error}</p>
            <button
              onClick={fetchAllResumes}
              className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-7">
          {/* Add New Resume Card */}
          <div
            className="h-[300px] flex flex-col gap-5 items-center justify-center bg-white rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/5 cursor-pointer transition-all"
            onClick={() => setOpenCreateModal(true)}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-purple-200/60 rounded-2xl">
              <LuCirclePlus className="text-xl text-purple-500" />
            </div>
            <h3 className="font-medium text-gray-800">Add New Resume</h3>
          </div>

          {/* Resume Cards */}
          {Array.isArray(allResumes) && allResumes.length > 0 ? (
            allResumes.map((resume) => (
              <ResumeSummaryCard
                key={resume?._id}
                imgUrl={resume?.thumbnailLink}
                title={resume?.title || "Untitled Resume"}
                lastUpdated={resume?.updatedAt ? moment(resume.updatedAt).format("Do MMM YYYY") : "Unknown date"}
                onSelect={() => handleResumeClick(resume?._id)}
              />
            ))
          ) : (
            <div className="col-span-4 flex items-center justify-center h-[300px] bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <div className="text-center">
                <LuCirclePlus className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No resumes</h3>
                <p className="mt-1 text-sm text-gray-500">Get started by creating your first resume.</p>
                <div className="mt-6">
                  <button
                    onClick={() => setOpenCreateModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700"
                  >
                    <LuCirclePlus className="-ml-1 mr-2 h-5 w-5" />
                    Create Resume
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Resume Create Modal */}
      <Modal isOpen={openCreateModal} onClose={() => setOpenCreateModal(false)} hideHeader>
        <CreateResumeForm />
      </Modal>
    </div>
  )
}

export default Dashboard
