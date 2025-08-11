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

### 1. Environment Configuration

Copy the environment example file and configure your Supabase settings:

```bash
cp .env.example .env
```

Update `.env` with your actual Supabase configuration:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_SITE_URL=http://localhost:3000
```

### 2. Supabase Database Setup

Execute the SQL commands in `/assets/supabase.md` to set up the required database schema:

1. Create the `notes` table
2. Enable Row Level Security (RLS)
3. Create security policies
4. Add performance indexes

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
```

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
