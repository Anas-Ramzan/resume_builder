"use client";

import { useState, useEffect } from "react";
import { LuSparkles, LuX, LuCopy, LuCheck, LuRefreshCw } from "react-icons/lu";
import axios from "axios";
import { BASE_URL } from "../../utils/apiPaths";

const AIWritingAssistant = ({
  isOpen,
  onClose,
  onSelectContent,
  fieldType = "job description",
  initialContext = {},
}) => {
  const [prompt, setPrompt] = useState("");
  const [generatedContent, setGeneratedContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  // Default prompt logic
  const getDefaultPrompt = () => {
    switch (fieldType) {
      case "job description":
        return `Write professional job description bullet points for my role as a ${initialContext.role || "professional"} at ${initialContext.company || "a company"} where I ${initialContext.responsibilities || "handled key tasks"}.`;

      case "profile summary":
        return `Write a strong profile summary for a ${initialContext.designation || "professional"} with ${initialContext.experience || "relevant"} experience.`;

      case "project description":
        return `Write a project description for my project titled "${initialContext.title || "My Project"}" which ${initialContext.details || "demonstrated strong outcomes using key technologies"}.`;

      default:
        return `Write professional resume content for the section: ${fieldType}`;
    }
  };

  useEffect(() => {
    setPrompt(getDefaultPrompt());
  }, [fieldType, initialContext]);

  const handleGenerateContent = async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedContent("");

    if (!prompt || prompt.trim().length < 10) {
      setError("Please provide a more detailed prompt.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(`${BASE_URL}/api/ai/generate`, {

          prompt,
          fieldType,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data?.content) {
        setGeneratedContent(response.data.content);
      } else {
        throw new Error("No content received from server.");
      }
    } catch (err) {
      console.error("Error generating content:", err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to generate content. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyContent = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUseContent = () => {
    onSelectContent(generatedContent);
    onClose();
  };

  const handleResetPrompt = () => {
    // setPrompt(getDefaultPrompt());
    // setError(null);
    setPrompt('')
    setGeneratedContent('')
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[90%] max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold flex items-center">
            <LuSparkles className="text-purple-500 mr-2" /> AI Writing Assistant
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <LuX size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 overflow-y-auto flex-grow">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              What would you like the AI to write?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 min-h-[100px]"
              placeholder="Describe what content you want to generate..."
            />
          </div>

          <div className="flex gap-2 mb-4">
            <button
              onClick={handleGenerateContent}
              disabled={isLoading || !prompt.trim()}
              className="btn-small bg-purple-600 text-white px-4 py-2 rounded-md flex items-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <LuRefreshCw className="animate-spin" /> Generating...
                </>
              ) : (
                <>
                  <LuSparkles /> Generate Content
                </>
              )}
            </button>

            <button onClick={handleResetPrompt} className="btn-small-light border px-4 py-2 rounded-md text-sm">
              Reset Prompt
            </button>
          </div>

          {error && <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4 border border-red-300">{error}</div>}

          {generatedContent && (
            <div className="border border-gray-200 rounded-md p-3 bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-medium">Generated Content</h4>
                <button
                  onClick={handleCopyContent}
                  className="text-purple-600 hover:text-purple-800 flex items-center gap-1 text-sm"
                >
                  {copied ? (
                    <>
                      <LuCheck size={16} /> Copied
                    </>
                  ) : (
                    <>
                      <LuCopy size={16} /> Copy
                    </>
                  )}
                </button>
              </div>
              <div className="whitespace-pre-line text-sm">{generatedContent}</div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t p-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={handleUseContent}
            disabled={!generatedContent}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50"
          >
            Use This Content
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIWritingAssistant;
