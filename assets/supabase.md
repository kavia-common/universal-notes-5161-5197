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

The application uses Supabase Auth with email/password authentication. Complete setup requires:

### 1. Supabase Dashboard Configuration

**IMPORTANT: Required Supabase Configuration Steps**

1. **Enable Email Authentication**
   - Go to Authentication > Providers in your Supabase dashboard
   - Ensure Email provider is enabled

2. **Configure URL Settings**
   - Go to Authentication > URL Configuration
   - Set **Site URL** to your production domain (e.g., `https://yourapp.com`)
   - Add these **Redirect URLs**:
     * `http://localhost:3000/**` (for development)
     * `https://yourapp.com/**` (for production)
     * `http://localhost:3000/auth/callback` (specific callback)
     * `https://yourapp.com/auth/callback` (production callback)

3. **Email Templates** (Optional)
   - Go to Authentication > Email Templates
   - Customize templates using `{{ .SiteURL }}` and `{{ .RedirectTo }}` variables
   - This ensures proper redirects between dev/prod environments

### 2. Environment Variables

The frontend application requires these environment variables in `.env`:

```env
# Required - Replace with your actual Supabase project values
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Optional - Defaults to localhost:3000 in development
VITE_SITE_URL=https://yourapp.com
```

### 3. Development vs Production

The application automatically handles URL differences between environments:

- **Development**: Uses `http://localhost:3000`
- **Production**: Uses `VITE_SITE_URL` environment variable
- **Vercel**: Automatically detects `VITE_VERCEL_URL`

## Implementation Details

### Authentication Flow

The application implements a complete authentication system with:

1. **Email/Password Authentication**
   - User registration with email confirmation
   - Sign in with password
   - Password reset functionality

2. **Dynamic URL Management**
   - Automatic environment detection
   - Proper redirect handling for email confirmations
   - OAuth support ready (Google, GitHub, etc.)

3. **Error Handling**
   - Comprehensive error pages for auth failures
   - Redirect URL validation
   - User-friendly error messages

### Security Features

- **Row Level Security (RLS)** enabled on notes table
- **User isolation** - users can only access their own notes
- **Secure authentication** with Supabase Auth
- **Email confirmation** for new accounts
- **Session management** with automatic refresh

### Key Components

1. **AuthContext** (`src/contexts/AuthContext.tsx`)
   - Manages authentication state
   - Provides auth methods to components

2. **Supabase Utilities** (`src/utils/supabase.ts`)
   - Dynamic URL management with `getURL()`
   - Configuration validation
   - Error handling helpers

3. **Auth Helpers** (`src/utils/auth.ts`)
   - Comprehensive authentication methods
   - Proper redirect handling
   - OAuth provider support

4. **Auth Callback** (`src/components/AuthCallback.tsx`)
   - Handles OAuth and email confirmation redirects
   - Processes authentication tokens

5. **Error Handling** (`src/pages/AuthError.tsx`)
   - User-friendly error pages
   - Different error types (redirect, email, generic)
   - Developer guidance for configuration issues

## Features Implemented

- ✅ User authentication (signup, login, logout)
- ✅ CRUD operations for notes with RLS
- ✅ Real-time data synchronization
- ✅ Email confirmation for new users
- ✅ Dynamic URL management for dev/prod
- ✅ Comprehensive error handling
- ✅ OAuth provider support (ready)
- ✅ Password reset functionality
- ✅ Session persistence and refresh

## Next Steps

1. **Set Environment Variables**: Update `.env` with your actual Supabase credentials
2. **Configure Supabase Dashboard**: Follow the URL configuration steps above
3. **Test Authentication**: Register a new user to verify email confirmation flow
4. **Deploy**: Ensure production environment variables are set correctly

## Troubleshooting

### Common Issues

1. **"Invalid API key" Error**
   - Check that `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set correctly
   - Verify the anon key is not the service role key

2. **"Redirect URL not in allowlist" Error**
   - Add your domain to the Redirect URLs in Supabase dashboard
   - Include both `http://localhost:3000/**` and your production URL

3. **Email Confirmation Not Working**
   - Check Site URL is set correctly in Supabase dashboard
   - Verify email templates are using proper redirect variables

4. **Environment Variables Not Loading**
   - Ensure variables start with `VITE_` prefix
   - Restart development server after changing `.env`
