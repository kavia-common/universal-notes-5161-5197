import React from 'react'
import { useNotes } from '../contexts/NotesContext'
import NoteEditor from '../components/NoteEditor'
import { FileTextIcon } from 'lucide-react'

// PUBLIC_INTERFACE
export default function Dashboard() {
  /**
   * Main dashboard page showing notes interface
   * @returns Dashboard with note editor or welcome screen
   */
  const { selectedNote, notes } = useNotes()

  if (selectedNote) {
    return <NoteEditor note={selectedNote} />
  }

  return (
    <div className="h-full flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-8">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileTextIcon className="w-8 h-8 text-gray-400" />
        </div>
        
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {notes.length === 0 ? 'Welcome to Notes' : 'Select a note to view'}
        </h2>
        
        <p className="text-gray-600 mb-6">
          {notes.length === 0 
            ? 'Create your first note to get started organizing your thoughts and ideas.'
            : 'Choose a note from the sidebar to view and edit its content.'
          }
        </p>

        {notes.length === 0 && (
          <div className="text-sm text-gray-500 space-y-2">
            <p>• Create and organize your notes</p>
            <p>• Access from any device</p>
            <p>• Search through your content</p>
          </div>
        )}
      </div>
    </div>
  )
}
