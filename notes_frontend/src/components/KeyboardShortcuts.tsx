import React, { useState, useEffect } from 'react'
import { HelpCircleIcon, XIcon } from 'lucide-react'

// PUBLIC_INTERFACE
export default function KeyboardShortcuts() {
  /**
   * Component showing keyboard shortcuts help modal
   * @returns Keyboard shortcuts help button and modal
   */
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Show help with Ctrl/Cmd + ?
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault()
        setIsOpen(true)
      }
      // Close modal with Escape
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const shortcuts = [
    { key: 'Ctrl + S', description: 'Save current note' },
    { key: 'Ctrl + /', description: 'Show keyboard shortcuts' },
    { key: 'Escape', description: 'Close modal or cancel edit' },
    { key: 'Tab', description: 'Navigate between elements' },
    { key: 'Enter', description: 'Submit forms' },
  ]

  return (
    <>
      {/* Help button */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        title="Keyboard shortcuts (Ctrl + /)"
      >
        <HelpCircleIcon className="w-5 h-5" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Keyboard Shortcuts
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4">
              <div className="space-y-3">
                {shortcuts.map((shortcut, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      {shortcut.description}
                    </span>
                    <kbd className="px-2 py-1 text-xs font-medium text-gray-500 bg-gray-100 border border-gray-200 rounded">
                      {shortcut.key}
                    </kbd>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Press <kbd className="px-1 py-0.5 text-xs bg-gray-100 border rounded">Ctrl + /</kbd> anytime to open this help
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
