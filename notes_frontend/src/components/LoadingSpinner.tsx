import React from 'react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

// PUBLIC_INTERFACE
export default function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  /**
   * Reusable loading spinner component
   * @param size - Size variant of the spinner
   * @param className - Additional CSS classes
   * @returns Loading spinner element
   */
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  return (
    <div className={`spinner ${sizeClasses[size]} ${className}`} />
  )
}
