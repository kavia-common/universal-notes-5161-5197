import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../contexts/AuthContext'
import LoadingSpinner from './LoadingSpinner'

// PUBLIC_INTERFACE
export default function AuthCallback() {
  /**
   * Authentication callback component to handle OAuth and email confirmations
   * @returns Loading screen while processing authentication callback
   */
  const navigate = useNavigate()

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Get the session from the URL
        const { data, error } = await supabase.auth.getSession()

        if (error) {
          console.error('Auth callback error:', error)
          navigate('/auth/error?message=' + encodeURIComponent(error.message))
          return
        }

        if (data.session) {
          // Successful authentication - redirect to dashboard
          navigate('/dashboard')
        } else {
          // No session found - redirect to login
          navigate('/login')
        }
      } catch (error) {
        console.error('Auth callback error:', error)
        navigate('/auth/error?message=' + encodeURIComponent('Authentication failed'))
      }
    }

    handleAuthCallback()
  }, [navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <LoadingSpinner size="lg" className="mb-4" />
        <p className="text-muted">Processing authentication...</p>
        <p className="text-sm text-gray-500 mt-2">Please wait while we complete your sign in.</p>
      </div>
    </div>
  )
}
