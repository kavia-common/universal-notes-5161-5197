-- =====================================================
-- Supabase Database Setup for Notes App
-- =====================================================
-- 
-- Run these SQL commands in your Supabase SQL Editor
-- (Dashboard > SQL Editor > New Query)
-- 
-- This will create the required table structure, security policies,
-- and performance indexes for the Notes application.

-- =====================================================
-- 1. Create the notes table
-- =====================================================

CREATE TABLE IF NOT EXISTS notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 2. Enable Row Level Security (RLS)
-- =====================================================

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- 3. Create security policies
-- =====================================================

-- Policy for viewing notes (users can only see their own notes)
CREATE POLICY "Users can view their own notes" ON notes
  FOR SELECT USING (auth.uid() = user_id);

-- Policy for creating notes (users can only create notes for themselves)
CREATE POLICY "Users can create their own notes" ON notes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy for updating notes (users can only update their own notes)
CREATE POLICY "Users can update their own notes" ON notes
  FOR UPDATE USING (auth.uid() = user_id);

-- Policy for deleting notes (users can only delete their own notes)
CREATE POLICY "Users can delete their own notes" ON notes
  FOR DELETE USING (auth.uid() = user_id);

-- =====================================================
-- 4. Create performance indexes
-- =====================================================

-- Index for efficient queries by user and update time
CREATE INDEX IF NOT EXISTS notes_user_id_updated_at_idx 
ON notes(user_id, updated_at DESC);

-- Index for efficient queries by user and creation time
CREATE INDEX IF NOT EXISTS notes_user_id_created_at_idx 
ON notes(user_id, created_at DESC);

-- =====================================================
-- 5. Create updated_at trigger function (optional)
-- =====================================================

-- Function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at when a note is modified
CREATE TRIGGER update_notes_updated_at 
    BEFORE UPDATE ON notes 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 6. Verify setup (optional check queries)
-- =====================================================

-- Check if table was created successfully
-- SELECT table_name, column_name, data_type 
-- FROM information_schema.columns 
-- WHERE table_name = 'notes' 
-- ORDER BY ordinal_position;

-- Check if RLS is enabled
-- SELECT schemaname, tablename, rowsecurity 
-- FROM pg_tables 
-- WHERE tablename = 'notes';

-- Check if policies are created
-- SELECT policyname, permissive, roles, cmd, qual 
-- FROM pg_policies 
-- WHERE tablename = 'notes';

-- =====================================================
-- Setup Complete!
-- =====================================================
-- 
-- Your database is now ready for the Notes application.
-- 
-- Next steps:
-- 1. Configure authentication in Supabase Dashboard
-- 2. Set up your environment variables in .env
-- 3. Test the application with user registration
-- 
-- For troubleshooting, check the Supabase logs in:
-- Dashboard > Logs > API / Auth / Database
