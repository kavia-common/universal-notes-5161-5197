import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

interface LayoutProps {
  children: React.ReactNode
}

// PUBLIC_INTERFACE
export default function Layout({ children }: LayoutProps) {
  /**
   * Main layout component with sidebar and header
   * @param children - Main content area components
   * @returns Layout with sidebar navigation and main content
   */
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
