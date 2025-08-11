import { format, isToday, isYesterday, parseISO } from 'date-fns'

// PUBLIC_INTERFACE
export function formatNoteDate(dateString: string): string {
  /**
   * Format a note's date for display
   * @param dateString - ISO date string
   * @returns Formatted date string (Today, Yesterday, or full date)
   */
  const date = parseISO(dateString)
  
  if (isToday(date)) {
    return 'Today'
  } else if (isYesterday(date)) {
    return 'Yesterday'
  } else {
    return format(date, 'MMMM d, yyyy')
  }
}

// PUBLIC_INTERFACE
export function formatNoteTime(dateString: string): string {
  /**
   * Format a note's time for display
   * @param dateString - ISO date string
   * @returns Formatted time string
   */
  const date = parseISO(dateString)
  return format(date, 'h:mm a')
}

// PUBLIC_INTERFACE
export function formatNoteDateTime(dateString: string): string {
  /**
   * Format a note's full date and time for display
   * @param dateString - ISO date string
   * @returns Formatted date and time string
   */
  const date = parseISO(dateString)
  return format(date, 'MMM d, yyyy h:mm a')
}
