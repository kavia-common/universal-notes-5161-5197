import { Note } from '../types'

// PUBLIC_INTERFACE
export function generateNotePreview(content: string, maxLength: number = 100): string {
  /**
   * Generate a preview of note content
   * @param content - Full note content
   * @param maxLength - Maximum length of preview
   * @returns Truncated preview string
   */
  if (!content.trim()) {
    return 'No content'
  }
  
  const preview = content.trim().replace(/\n+/g, ' ')
  
  if (preview.length <= maxLength) {
    return preview
  }
  
  return preview.substring(0, maxLength).trim() + '...'
}

// PUBLIC_INTERFACE
export function searchNotes(notes: Note[], searchTerm: string): Note[] {
  /**
   * Search through notes by title and content
   * @param notes - Array of notes to search
   * @param searchTerm - Search query
   * @returns Filtered array of notes matching the search term
   */
  if (!searchTerm.trim()) {
    return notes
  }
  
  const lowercaseSearch = searchTerm.toLowerCase()
  
  return notes.filter(note =>
    note.title.toLowerCase().includes(lowercaseSearch) ||
    note.content.toLowerCase().includes(lowercaseSearch)
  )
}

// PUBLIC_INTERFACE
export function groupNotesByDate(notes: Note[]): Record<string, Note[]> {
  /**
   * Group notes by their update date
   * @param notes - Array of notes to group
   * @returns Object with date keys and note arrays as values
   */
  return notes.reduce((groups, note) => {
    const date = new Date(note.updated_at)
    let dateKey: string

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
    const noteDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())

    if (noteDate.getTime() === today.getTime()) {
      dateKey = 'Today'
    } else if (noteDate.getTime() === yesterday.getTime()) {
      dateKey = 'Yesterday'
    } else {
      dateKey = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    }

    if (!groups[dateKey]) {
      groups[dateKey] = []
    }
    groups[dateKey].push(note)
    return groups
  }, {} as Record<string, Note[]>)
}

// PUBLIC_INTERFACE
export function validateNoteTitle(title: string): string {
  /**
   * Validate and clean note title
   * @param title - Raw title input
   * @returns Cleaned title or default
   */
  const cleaned = title.trim()
  return cleaned || 'Untitled Note'
}
