# Supabase Configuration for Notes App

## Database Schema

The notes application requires the following database table:

### Notes Table

```sql
CREATE TABLE notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Create policies for users to only access their own notes
CREATE POLICY "Users can view their own notes" ON notes
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own notes" ON notes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own notes" ON notes
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own notes" ON notes
  FOR DELETE USING (auth.uid() = user_id);

-- Create index for better performance
CREATE INDEX notes_user_id_updated_at_idx ON notes(user_id, updated_at DESC);
```

## Authentication Configuration

The application uses Supabase Auth with email/password authentication. Make sure to:

1. Enable email authentication in your Supabase project
2. Configure email templates for signup confirmation
3. Set appropriate site URL for email redirects

## Environment Variables Required

The frontend application requires these environment variables:

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key
- `VITE_SITE_URL`: The URL where your application is hosted (used for email redirects)

## Features Implemented

- User authentication (signup, login, logout)
- CRUD operations for notes
- Real-time data synchronization
- Row-level security ensuring users only access their own notes
- Email confirmation for new users
