import React, { useState, useEffect } from 'react'
import { SaveIcon, TrashIcon, EditIcon } from 'lucide-react'
import { useNotes, Note } from '../contexts/NotesContext'
import { formatNoteDateTime } from '../utils/dateUtils'
import { validateNoteTitle } from '../utils/noteUtils'

interface NoteEditorProps {
  note: Note
}

// PUBLIC_INTERFACE
export default function NoteEditor({ note }: NoteEditorProps) {
  /**
   * Note editor component for viewing and editing notes
   * @param note - The note to display and edit
   * @returns Note editor with save and delete functionality
   */
  const { updateNote, deleteNote } = useNotes()
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    setTitle(note.title)
    setContent(note.content)
    setIsEditing(false)
  }, [note.id])

  const handleSave = async () => {
    if (isSaving) return

    setIsSaving(true)
    const validatedTitle = validateNoteTitle(title)
    const updatedNote = await updateNote(note.id, validatedTitle, content)
    if (updatedNote) {
      setTitle(validatedTitle)
      setIsEditing(false)
    }
    setIsSaving(false)
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await deleteNote(note.id)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === 's') {
      e.preventDefault()
      handleSave()
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Editor Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <div className="flex-1">
          {isEditing ? (
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Note title..."
              className="input text-lg font-semibold border-0 p-0 focus:ring-0"
              autoFocus
            />
          ) : (
            <h1 className="text-lg font-semibold text-gray-900">
              {title || 'Untitled Note'}
            </h1>
          )}
          <p className="text-sm text-gray-500 mt-1">
            Last updated {formatNoteDateTime(note.updated_at)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="btn btn-primary btn-sm"
            >
              {isSaving ? (
                <div className="spinner" />
              ) : (
                <SaveIcon className="w-4 h-4" />
              )}
              Save
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-secondary btn-sm"
            >
              <EditIcon className="w-4 h-4" />
              Edit
            </button>
          )}
          
          <button
            onClick={handleDelete}
            className="btn btn-accent btn-sm"
          >
            <TrashIcon className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 p-6">
        {isEditing ? (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Start writing your note..."
            className="input textarea w-full h-full resize-none border-0 p-0 focus:ring-0"
          />
        ) : (
          <div className="whitespace-pre-wrap text-gray-900 leading-relaxed">
            {content || (
              <p className="text-gray-500 italic">
                This note is empty. Click Edit to add content.
              </p>
            )}
          </div>
        )}
      </div>

      {isEditing && (
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Press Ctrl+S to save your changes
          </p>
        </div>
      )}
    </div>
  )
}
