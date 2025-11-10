"use client"

import { useState, useEffect } from "react"

interface SubmissionResultProps {
  data: {
    firstName: string
    lastName: string
    email: string
    phoneNumber: string
    dateOfBirth: string
    gender: string
    country: string
    agreeToNewsletter: boolean
  }
  onClose: () => void
}

export function SubmissionResult({ data, onClose }: SubmissionResultProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onClose()
    }, 8000)
    return () => clearTimeout(timer)
  }, [onClose])

  if (!isVisible) return null

  return (
    <div
      className="fixed top-4 right-4 max-w-md bg-green-50 border border-green-200 rounded-lg shadow-lg p-6 z-50 animate-in slide-in-from-right-5"
      role="alert"
      aria-live="polite"
      data-testid="submission-success-message"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-green-900 mb-2">Registration Successful!</h3>
          <p className="text-sm text-green-700 mb-3">
            Welcome,{" "}
            <span className="font-semibold">
              {data.firstName} {data.lastName}
            </span>
            !
          </p>
          <div className="text-xs text-green-700 space-y-1 bg-white p-3 rounded border border-green-100">
            <p>
              <strong>Email:</strong> {data.email}
            </p>
            <p>
              <strong>Phone:</strong> {data.phoneNumber}
            </p>
            <p>
              <strong>Newsletter:</strong> {data.agreeToNewsletter ? "Subscribed ✓" : "Not subscribed"}
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setIsVisible(false)
            onClose()
          }}
          className="text-green-600 hover:text-green-800"
          aria-label="Close success message"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
