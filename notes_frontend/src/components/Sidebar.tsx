import React, { useState } from 'react'
import { PlusIcon, SearchIcon, FileTextIcon, MenuIcon, XIcon } from 'lucide-react'
import { useNotes } from '../contexts/NotesContext'
import { searchNotes, groupNotesByDate, generateNotePreview } from '../utils/noteUtils'
import { formatNoteTime } from '../utils/dateUtils'

// PUBLIC_INTERFACE
export default function Sidebar() {
  /**
   * Sidebar component with notes list and navigation
   * @returns Sidebar with notes organized by date
   */
  const { notes, selectedNote, selectNote, createNote } = useNotes()
  const [searchTerm, setSearchTerm] = useState('')
  const [isCollapsed, setIsCollapsed] = useState(false)

  const filteredNotes = searchNotes(notes, searchTerm)
  const groupedNotes = groupNotesByDate(filteredNotes)

  const handleCreateNote = async () => {
    const note = await createNote('Untitled Note', '')
    if (note) {
      selectNote(note)
    }
  }

  return (
    <>
      {/* Mobile overlay */}
      {!isCollapsed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed md:relative top-0 left-0 h-full bg-white border-r border-gray-200 z-50
        transition-transform duration-300 ease-in-out
        ${isCollapsed ? '-translate-x-full md:translate-x-0 md:w-80' : 'translate-x-0 w-80'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-lg font-semibold text-gray-900">Notes</h1>
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="md:hidden p-2 text-gray-500 hover:text-gray-700"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            
            {/* Create Note Button */}
            <button
              onClick={handleCreateNote}
              className="btn btn-primary w-full"
            >
              <PlusIcon className="w-4 h-4" />
              New Note
            </button>
          </div>

          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* Notes List */}
          <div className="flex-1 overflow-y-auto">
            {Object.keys(groupedNotes).length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                <FileTextIcon className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No notes found</p>
                {searchTerm && (
                  <p className="text-xs mt-1">Try a different search term</p>
                )}
              </div>
            ) : (
              Object.entries(groupedNotes).map(([dateKey, dateNotes]) => (
                <div key={dateKey} className="mb-4">
                  <h3 className="px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
                    {dateKey}
                  </h3>
                  {dateNotes.map((note) => (
                    <button
                      key={note.id}
                      onClick={() => selectNote(note)}
                      className={`w-full text-left p-4 hover:bg-gray-50 border-l-2 transition-colors ${
                        selectedNote?.id === note.id
                          ? 'bg-blue-50 border-blue-500'
                          : 'border-transparent'
                      }`}
                    >
                      <h4 className="font-medium text-gray-900 mb-1 truncate">
                        {note.title || 'Untitled Note'}
                      </h4>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {generateNotePreview(note.content, 80)}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        {formatNoteTime(note.updated_at)}
                      </p>
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="fixed top-4 left-4 z-30 md:hidden bg-white rounded-lg shadow-lg p-2 border border-gray-200"
      >
        <MenuIcon className="w-5 h-5 text-gray-600" />
      </button>
    </>
  )
}
