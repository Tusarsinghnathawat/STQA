"use client"

import type React from "react"

interface FormCheckboxProps {
  label: string
  name: string
  checked: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
  required?: boolean
  "data-testid"?: string
}

export function FormCheckbox({
  label,
  name,
  checked,
  onChange,
  error,
  required = false,
  "data-testid": dataTestId,
}: FormCheckboxProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-start gap-3">
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="mt-1 w-4 h-4 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer accent-blue-600"
          data-testid={dataTestId}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
        <label htmlFor={name} className="text-sm text-gray-700 cursor-pointer">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      </div>
      {error && (
        <p id={`${name}-error`} className="text-sm text-red-600 font-medium ml-7">
          ✕ {error}
        </p>
      )}
    </div>
  )
}
