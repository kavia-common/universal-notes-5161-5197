export interface User {
  id: string
  email: string
  created_at: string
}

export interface Note {
  id: string
  title: string
  content: string
  created_at: string
  updated_at: string
  user_id: string
}

export interface AuthError {
  message: string
  status?: number
}

export interface CreateNoteRequest {
  title: string
  content: string
}

export interface UpdateNoteRequest {
  id: string
  title: string
  content: string
}
