# Notes Frontend

A modern, responsive web-based note-taking application built with React, TypeScript, and Vite. Features user authentication, CRUD operations for notes, date-based organization, and a clean, minimalistic interface.

## Features

- 🔐 **User Authentication** - Secure signup/login with Supabase Auth
- 📝 **Create, Edit, Delete Notes** - Full CRUD operations for note management
- 📅 **Date Organization** - Notes automatically organized by creation/update date
- 🔍 **Search Functionality** - Search through note titles and content
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Clean UI** - Minimalistic, light-themed interface with custom colors
- ⚡ **Real-time Updates** - Changes sync instantly across sessions

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Design

- **Primary Color**: #4F8EF7 (Blue)
- **Secondary Color**: #FFD700 (Gold)
- **Accent Color**: #FF4081 (Pink)
- **Theme**: Light with clean, minimalistic design
- **Layout**: Sidebar navigation with main content area

## Prerequisites

- Node.js 18+ and npm
- Supabase account and project

## Setup Instructions

### 1. Supabase Project Setup

First, create and configure your Supabase project:

1. **Create Supabase Project**
   - Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
   - Click "New Project"
   - Choose organization and fill project details
   - Wait for project to be ready (this can take a few minutes)

2. **Get Your Credentials**
   - Go to Settings > API
   - Copy your **Project URL** and **anon public key**
   - Keep these safe - you'll need them in the next step

### 2. Environment Configuration

Configure your environment variables:

```bash
# Copy the example environment file
cp .env.example .env
```

Edit `.env` and replace the placeholder values with your actual Supabase credentials:

```env
# Replace these with your actual Supabase values
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here
VITE_SITE_URL=http://localhost:3000
```

**Important**: Never commit your actual credentials to version control. The `.env` file is already in `.gitignore`.

### 3. Database Setup

Set up your database schema using one of these methods:

**Option A: Using Supabase SQL Editor (Recommended)**
1. Go to your Supabase Dashboard > SQL Editor
2. Click "New Query"
3. Copy and paste the contents of `setup-database.sql`
4. Click "Run" to execute the setup

**Option B: Manual Setup**
1. Go to your Supabase Dashboard > SQL Editor
2. Execute the SQL commands from `/assets/supabase.md`:
   - Create the `notes` table
   - Enable Row Level Security (RLS)
   - Create security policies
   - Add performance indexes

### 4. Authentication Configuration

Configure authentication in your Supabase dashboard:

1. **Enable Email Authentication**
   - Go to Authentication > Providers
   - Ensure "Email" is enabled

2. **Configure URL Settings**
   - Go to Authentication > URL Configuration
   - Set **Site URL**: `http://localhost:3000` (development) or your production URL
   - Add **Redirect URLs**:
     ```
     http://localhost:3000/**
     http://localhost:3000/auth/callback
     https://yourapp.com/**
     https://yourapp.com/auth/callback
     ```

### 5. Install Dependencies

```bash
npm install
```

### 6. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 7. Test Your Setup

1. Open the application in your browser
2. Click "Create New Account" to register
3. Check your email for the confirmation link
4. After confirming, you should be able to sign in and create notes

### 8. Build for Production

```bash
npm run build
```

## Troubleshooting

### Common Issues

**"Invalid API key" Error**
- Double-check your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`
- Make sure you're using the **anon public key**, not the service role key
- Restart your development server after changing environment variables

**"Redirect URL not in allowlist" Error**
- Add your domain to the Redirect URLs in Supabase Dashboard
- Include both development (`http://localhost:3000/**`) and production URLs
- Make sure to include the `/auth/callback` path

**Email Confirmation Not Working**
- Check that the Site URL is configured correctly in Supabase Dashboard
- Verify your email provider settings in Authentication > Settings
- Check the Auth logs in Dashboard > Logs for any errors

**Build Errors**
- Ensure all dependencies are installed: `npm install`
- Clear cache: `rm -rf node_modules/.vite` and restart dev server
- Check TypeScript errors: `npm run lint`

**Database Connection Issues**
- Verify your project is not paused (free tier pauses after inactivity)
- Check your database URL and credentials
- Ensure RLS policies are set up correctly

### Development Tips

- Use the browser's Network tab to debug API calls
- Check Supabase Dashboard > Logs for server-side errors
- Enable verbose logging in development by adding `console.log` statements
- Use the Supabase CLI for advanced database management

### Getting Help

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ErrorBoundary.tsx
│   ├── Header.tsx
│   ├── Layout.tsx
│   ├── NoteEditor.tsx
│   ├── ProtectedRoute.tsx
│   └── Sidebar.tsx
├── contexts/           # React contexts for state management
│   ├── AuthContext.tsx
│   └── NotesContext.tsx
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── dateUtils.ts
│   └── noteUtils.ts
├── App.tsx             # Main app component
├── index.css           # Global styles
└── main.tsx            # Application entry point
```

## Key Components

### Authentication
- **AuthContext**: Manages user authentication state and methods
- **ProtectedRoute**: Guards routes requiring authentication
- **Login/Register**: User authentication pages

### Notes Management
- **NotesContext**: Handles CRUD operations and note state
- **NoteEditor**: Rich editor for viewing and editing notes
- **Sidebar**: Navigation with notes list and search

### Layout
- **Layout**: Main application layout with header and sidebar
- **Header**: User menu and application header
- **ErrorBoundary**: Catches and displays React errors gracefully

## Usage

1. **Sign Up**: Create a new account with email and password
2. **Sign In**: Login with your credentials
3. **Create Notes**: Click "New Note" in the sidebar
4. **Edit Notes**: Select a note and click "Edit" to modify content
5. **Search**: Use the search bar to find specific notes
6. **Organize**: Notes are automatically grouped by date (Today, Yesterday, specific dates)
7. **Delete**: Remove notes with the delete button in the editor

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Consistent coding patterns
- Comprehensive error handling
- Responsive design principles

## Deployment

The application is configured to work with various hosting platforms. Ensure your environment variables are properly set in your deployment environment.

## Contributing

1. Follow TypeScript best practices
2. Maintain responsive design
3. Add appropriate error handling
4. Update documentation for new features
5. Test across different devices and browsers
