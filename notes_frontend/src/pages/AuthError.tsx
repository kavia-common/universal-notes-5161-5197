import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AlertTriangleIcon, MailIcon, LinkIcon } from 'lucide-react'

// PUBLIC_INTERFACE
export default function AuthError() {
  /**
   * Authentication error page component
   * @returns Error page with appropriate messaging based on error type
   */
  const [searchParams] = useSearchParams()
  const errorType = searchParams.get('type')
  const errorMessage = searchParams.get('message')

  const getErrorInfo = () => {
    switch (errorType) {
      case 'redirect':
        return {
          icon: LinkIcon,
          title: 'Redirect URL Error',
          message: 'The redirect URL is not configured properly. Please contact support.',
          suggestion: 'Make sure your domain is added to the allowed redirect URLs in your Supabase project settings.'
        }
      case 'email':
        return {
          icon: MailIcon,
          title: 'Email Confirmation Error',
          message: 'There was an issue with email confirmation.',
          suggestion: 'Please check your email for the confirmation link or try signing up again.'
        }
      default:
        return {
          icon: AlertTriangleIcon,
          title: 'Authentication Error',
          message: errorMessage || 'An unexpected authentication error occurred.',
          suggestion: 'Please try signing in again. If the problem persists, contact support.'
        }
    }
  }

  const errorInfo = getErrorInfo()
  const IconComponent = errorInfo.icon

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <IconComponent className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            {errorInfo.title}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {errorInfo.message}
          </p>
          <p className="mt-4 text-sm text-gray-500">
            {errorInfo.suggestion}
          </p>
        </div>

        <div className="space-y-4">
          <Link
            to="/login"
            className="btn btn-primary w-full"
          >
            Back to Sign In
          </Link>
          
          <Link
            to="/register"
            className="btn btn-secondary w-full"
          >
            Create New Account
          </Link>
        </div>

        {errorType === 'redirect' && (
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="text-sm font-medium text-yellow-800 mb-2">
              For Developers
            </h3>
            <p className="text-xs text-yellow-700">
              Add your domain to the allowed redirect URLs in your Supabase project:
              Authentication → URL Configuration → Site URL and Redirect URLs
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
