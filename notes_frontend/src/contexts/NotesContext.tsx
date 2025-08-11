import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './AuthContext'
import { useAuth } from './AuthContext'

export interface Note {
  id: string
  title: string
  content: string
  created_at: string
  updated_at: string
  user_id: string
}

interface NotesContextType {
  notes: Note[]
  loading: boolean
  selectedNote: Note | null
  createNote: (title: string, content: string) => Promise<Note | null>
  updateNote: (id: string, title: string, content: string) => Promise<Note | null>
  deleteNote: (id: string) => Promise<boolean>
  selectNote: (note: Note | null) => void
  refreshNotes: () => Promise<void>
}

const NotesContext = createContext<NotesContextType | undefined>(undefined)

// PUBLIC_INTERFACE
export function useNotes() {
  /**
   * Hook to access notes context
   * @returns NotesContextType object with notes state and CRUD methods
   */
  const context = useContext(NotesContext)
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider')
  }
  return context
}

interface NotesProviderProps {
  children: React.ReactNode
}

// PUBLIC_INTERFACE
export function NotesProvider({ children }: NotesProviderProps) {
  /**
   * Provider component for notes context
   * @param children - React children components
   */
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const { user } = useAuth()

  const fetchNotes = async () => {
    if (!user) return

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })

      if (error) {
        console.error('Error fetching notes:', error)
        return
      }

      setNotes(data || [])
    } catch (error) {
      console.error('Error fetching notes:', error)
    } finally {
      setLoading(false)
    }
  }

  const createNote = async (title: string, content: string): Promise<Note | null> => {
    if (!user) return null

    try {
      const newNote = {
        title,
        content,
        user_id: user.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const { data, error } = await supabase
        .from('notes')
        .insert([newNote])
        .select()
        .single()

      if (error) {
        console.error('Error creating note:', error)
        return null
      }

      setNotes(prev => [data, ...prev])
      return data
    } catch (error) {
      console.error('Error creating note:', error)
      return null
    }
  }

  const updateNote = async (id: string, title: string, content: string): Promise<Note | null> => {
    if (!user) return null

    try {
      const { data, error } = await supabase
        .from('notes')
        .update({
          title,
          content,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .eq('user_id', user.id)
        .select()
        .single()

      if (error) {
        console.error('Error updating note:', error)
        return null
      }

      setNotes(prev => prev.map(note => note.id === id ? data : note))
      if (selectedNote?.id === id) {
        setSelectedNote(data)
      }
      return data
    } catch (error) {
      console.error('Error updating note:', error)
      return null
    }
  }

  const deleteNote = async (id: string): Promise<boolean> => {
    if (!user) return false

    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id)

      if (error) {
        console.error('Error deleting note:', error)
        return false
      }

      setNotes(prev => prev.filter(note => note.id !== id))
      if (selectedNote?.id === id) {
        setSelectedNote(null)
      }
      return true
    } catch (error) {
      console.error('Error deleting note:', error)
      return false
    }
  }

  const selectNote = (note: Note | null) => {
    setSelectedNote(note)
  }

  const refreshNotes = async () => {
    await fetchNotes()
  }

  useEffect(() => {
    if (user) {
      fetchNotes()
    } else {
      setNotes([])
      setSelectedNote(null)
    }
  }, [user])

  const value: NotesContextType = {
    notes,
    loading,
    selectedNote,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
    refreshNotes,
  }

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  )
}
