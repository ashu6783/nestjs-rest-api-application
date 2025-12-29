# Notes App Frontend

A modern React + TypeScript frontend for the Notes application.

## Features

- 🔐 User Authentication (Login/Register)
- 📝 Create, Read, Update, Delete Notes
- 🎨 Modern UI with Tailwind CSS
- 🔒 Protected Routes
- 📱 Responsive Design

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling

## Getting Started

### Prerequisites

- Node.js (v20.19.0 or >=22.12.0 recommended)
- npm or yarn
- Backend server running on `http://localhost:3000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (Vite's default port).

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   ├── NoteCard.tsx
│   │   ├── NoteForm.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/        # React contexts
│   │   └── AuthContext.tsx
│   ├── pages/          # Page components
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Notes.tsx
│   ├── services/       # API services
│   │   └── api.ts
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── style.css       # Global styles
├── index.html
└── package.json
```

## API Configuration

The API base URL is configured in `src/services/api.ts`. By default, it points to `http://localhost:3000/api`.

To change the API URL, update the `API_URL` constant in `src/services/api.ts`.

## Usage

1. **Register a new account** or **Login** with existing credentials
2. Once logged in, you'll be redirected to the Notes page
3. Create new notes by clicking the "+ New Note" button
4. Edit notes by clicking the "Edit" button on any note card
5. Delete notes by clicking the "Delete" button (with confirmation)
6. Logout using the button in the navigation bar

## Notes

- The authentication token is stored in localStorage
- All API requests automatically include the Bearer token
- The frontend automatically redirects to login if the token is invalid or expired
- Password requirements: Minimum 8 characters with uppercase, lowercase, number, and symbol

