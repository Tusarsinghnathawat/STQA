"use client"

import type React from "react"

import { useState } from "react"
import { FormInput } from "./form-input"
import { FormSelect } from "./form-select"
import { FormCheckbox } from "./form-checkbox"
import { SubmissionResult } from "./submission-result"

interface FormData {
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  dateOfBirth: string
  gender: string
  country: string
  password: string
  confirmPassword: string
  agreeToTerms: boolean
  agreeToNewsletter: boolean
}

interface FormErrors {
  [key: string]: string
}

export function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    gender: "",
    country: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    agreeToNewsletter: false,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedData, setSubmittedData] = useState<FormData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Validation Rules
  const validateField = (name: string, value: string | boolean): string => {
    switch (name) {
      case "firstName":
        if (!value) return "First name is required"
        if (String(value).length < 2) return "First name must be at least 2 characters"
        if (String(value).length > 50) return "First name must not exceed 50 characters"
        if (!/^[a-zA-Z\s'-]+$/.test(String(value)))
          return "First name can only contain letters, spaces, hyphens, and apostrophes"
        return ""

      case "lastName":
        if (!value) return "Last name is required"
        if (String(value).length < 2) return "Last name must be at least 2 characters"
        if (String(value).length > 50) return "Last name must not exceed 50 characters"
        if (!/^[a-zA-Z\s'-]+$/.test(String(value)))
          return "Last name can only contain letters, spaces, hyphens, and apostrophes"
        return ""

      case "email":
        if (!value) return "Email is required"
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value))) return "Please enter a valid email address"
        if (String(value).length > 100) return "Email must not exceed 100 characters"
        return ""

      case "phoneNumber":
        if (!value) return "Phone number is required"
        if (!/^\+?[0-9\s\-$$$$]{10,}$/.test(String(value).replace(/\s/g, "")))
          return "Please enter a valid phone number (at least 10 digits)"
        return ""

      case "dateOfBirth":
        if (!value) return "Date of birth is required"
        const birthDate = new Date(String(value))
        const today = new Date()
        let age = today.getFullYear() - birthDate.getFullYear()
        const monthDiff = today.getMonth() - birthDate.getMonth()
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--
        }
        if (age < 18) return "You must be at least 18 years old"
        if (age > 120) return "Please enter a valid date of birth"
        return ""

      case "gender":
        if (!value) return "Please select a gender"
        return ""

      case "country":
        if (!value) return "Please select a country"
        return ""

      case "password":
        if (!value) return "Password is required"
        if (String(value).length < 8) return "Password must be at least 8 characters"
        if (!/[A-Z]/.test(String(value))) return "Password must contain at least one uppercase letter"
        if (!/[a-z]/.test(String(value))) return "Password must contain at least one lowercase letter"
        if (!/[0-9]/.test(String(value))) return "Password must contain at least one number"
        if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(String(value)))
          return "Password must contain at least one special character"
        return ""

      case "confirmPassword":
        if (!value) return "Please confirm your password"
        if (String(value) !== formData.password) return "Passwords do not match"
        return ""

      case "agreeToTerms":
        if (!value) return "You must agree to the terms and conditions"
        return ""

      default:
        return ""
    }
  }

  // Validate all fields
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key as keyof FormData])
      if (error) {
        newErrors[key] = error
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle input change with real-time validation
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const newValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }))

    // Real-time validation - clear error if field becomes valid
    const error = validateField(name, newValue)
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }))
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Reset submission state
    setIsSubmitted(false)
    setSubmittedData(null)

    // Validate form
    if (!validateForm()) {
      return
    }

    // Simulate API call
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Success
      setIsSubmitted(true)
      setSubmittedData(formData)

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        dateOfBirth: "",
        gender: "",
        country: "",
        password: "",
        confirmPassword: "",
        agreeToTerms: false,
        agreeToNewsletter: false,
      })

      setErrors({})
    } catch (error) {
      console.error("Submission error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Handle reset
  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      dateOfBirth: "",
      gender: "",
      country: "",
      password: "",
      confirmPassword: "",
      agreeToTerms: false,
      agreeToNewsletter: false,
    })
    setErrors({})
    setIsSubmitted(false)
    setSubmittedData(null)
  }

  return (
    <>
      {isSubmitted && submittedData && <SubmissionResult data={submittedData} onClose={() => setIsSubmitted(false)} />}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-xl p-8 space-y-6"
        id="registration-form"
        data-testid="registration-form"
      >
        {/* Personal Information Section */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              label="First Name"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              error={errors.firstName}
              placeholder="John"
              data-testid="firstName-input"
            />
            <FormInput
              label="Last Name"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
              error={errors.lastName}
              placeholder="Doe"
              data-testid="lastName-input"
            />
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
          <div className="space-y-4">
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="john.doe@example.com"
              data-testid="email-input"
            />
            <FormInput
              label="Phone Number"
              name="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              error={errors.phoneNumber}
              placeholder="+1 (555) 123-4567"
              data-testid="phoneNumber-input"
            />
          </div>
        </div>

        {/* Demographics Section */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Demographics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              label="Date of Birth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              error={errors.dateOfBirth}
              data-testid="dateOfBirth-input"
            />
            <FormSelect
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              error={errors.gender}
              options={[
                { value: "", label: "Select Gender" },
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "other", label: "Other" },
                { value: "prefer-not-to-say", label: "Prefer not to say" },
              ]}
              data-testid="gender-select"
            />
          </div>

          <div className="mt-4">
            <FormSelect
              label="Country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              error={errors.country}
              options={[
                { value: "", label: "Select Country" },
                { value: "us", label: "United States" },
                { value: "uk", label: "United Kingdom" },
                { value: "ca", label: "Canada" },
                { value: "au", label: "Australia" },
                { value: "in", label: "India" },
                { value: "other", label: "Other" },
              ]}
              data-testid="country-select"
            />
          </div>
        </div>

        {/* Security Section */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Security</h2>
          <div className="space-y-4">
            <FormInput
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="Enter a strong password"
              data-testid="password-input"
            />
            <div className="bg-blue-50 p-3 rounded border border-blue-200 text-sm text-blue-800">
              <p className="font-semibold mb-1">Password Requirements:</p>
              <ul className="list-disc list-inside space-y-1 text-xs">
                <li>At least 8 characters long</li>
                <li>Contains uppercase letter (A-Z)</li>
                <li>Contains lowercase letter (a-z)</li>
                <li>Contains number (0-9)</li>
                <li>Contains special character (!@#$%^&* etc.)</li>
              </ul>
            </div>
            <FormInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              placeholder="Re-enter your password"
              data-testid="confirmPassword-input"
            />
          </div>
        </div>

        {/* Agreements Section */}
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Agreements</h2>
          <div className="space-y-3">
            <FormCheckbox
              label="I agree to the Terms and Conditions"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              error={errors.agreeToTerms}
              required
              data-testid="agreeToTerms-checkbox"
            />
            <FormCheckbox
              label="I would like to receive newsletter updates"
              name="agreeToNewsletter"
              checked={formData.agreeToNewsletter}
              onChange={handleChange}
              data-testid="agreeToNewsletter-checkbox"
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
            id="submit-button"
            data-testid="submit-button"
          >
            {isLoading ? "Submitting..." : "Create Account"}
          </button>
          <button
            type="reset"
            onClick={handleReset}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
            id="reset-button"
            data-testid="reset-button"
          >
            Clear Form
          </button>
        </div>
      </form>
    </>
  )
}
