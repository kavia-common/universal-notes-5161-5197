// Utility functions for Supabase configuration and URL management

/**
 * Get the site URL from environment variables with fallbacks
 * Allows easy switching between development and production environments
 * @returns The properly formatted site URL
 */
export const getURL = () => {
  let url = import.meta.env.VITE_SITE_URL || 
    import.meta.env.VITE_VERCEL_URL || 
    'http://localhost:3000'

  // Ensure URL starts with http/https
  if (!url.startsWith('http')) {
    url = `https://${url}`
  }

  // Ensure URL ends with /
  if (!url.endsWith('/')) {
    url = `${url}/`
  }

  return url
}

/**
 * Handle authentication errors with appropriate redirects
 * @param error - The authentication error object
 * @param navigate - Router navigation function
 */
export const handleAuthError = (error: any, navigate?: (path: string) => void) => {
  console.error('Authentication error:', error)

  if (!navigate) return

  if (error.message?.includes('redirect')) {
    // Redirect URL not in allowlist
    navigate('/auth/error?type=redirect')
  } else if (error.message?.includes('email')) {
    // Email confirmation issues
    navigate('/auth/error?type=email')
  } else {
    // Generic auth error
    navigate('/auth/error')
  }
}

/**
 * Validate Supabase configuration
 * @returns Object with validation status and missing variables
 */
export const validateSupabaseConfig = () => {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  
  const missing = []
  
  if (!url || url === 'https://your-project.supabase.co') {
    missing.push('VITE_SUPABASE_URL')
  }
  
  if (!key || key === 'your-anon-key-here' || key === 'your-anon-key') {
    missing.push('VITE_SUPABASE_ANON_KEY')
  }
  
  return {
    isValid: missing.length === 0,
    missing,
    message: missing.length > 0 ? 
      `Missing or invalid Supabase configuration: ${missing.join(', ')}` : 
      'Supabase configuration is valid'
  }
}
