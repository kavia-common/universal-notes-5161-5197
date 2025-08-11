import React, { useState } from 'react'
import { LogOutIcon, UserIcon } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import KeyboardShortcuts from './KeyboardShortcuts'

// PUBLIC_INTERFACE
export default function Header() {
  /**
   * Header component with user menu and actions
   * @returns Header with user information and logout
   */
  const { user, signOut } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    setShowUserMenu(false)
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1"></div>
        
        {/* Actions */}
        <div className="flex items-center gap-2">
          <KeyboardShortcuts />
          
          {/* User Menu */}
          <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <UserIcon className="w-5 h-5" />
            <span className="text-sm font-medium">
              {user?.email}
            </span>
          </button>

          {showUserMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowUserMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                <button
                  onClick={handleSignOut}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <LogOutIcon className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            </>
          )}
          </div>
        </div>
      </div>
    </header>
  )
}
