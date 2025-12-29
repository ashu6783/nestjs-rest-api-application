## Quick Start

### 1. Start the Backend (if not already running)

```bash
cd notes
npm run start:dev
```

The backend will run on `http://localhost:3000`

**Note:** CORS has been enabled in the backend to allow requests from the frontend.

### 2. Start the Frontend

Open a new terminal and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

## Features Implemented

✅ **Authentication**
- User registration with password validation
- User login
- JWT token storage and management
- Automatic token inclusion in API requests

✅ **Notes Management**
- View all notes (grid layout)
- Create new notes
- Edit existing notes
- Delete notes (with confirmation)
- Real-time UI updates

✅ **UI/UX**
- Modern, responsive design with Tailwind CSS
- Beautiful gradient backgrounds
- Smooth transitions and hover effects
- Loading states and error handling
- Protected routes (redirects to login if not authenticated)

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── NoteCard.tsx     # Individual note display card
│   │   ├── NoteForm.tsx     # Create/Edit note form
│   │   └── ProtectedRoute.tsx # Route protection wrapper
│   ├── contexts/            # React context providers
│   │   └── AuthContext.tsx  # Authentication state management
│   ├── pages/               # Page components
│   │   ├── Login.tsx        # Login page
│   │   ├── Register.tsx     # Registration page
│   │   └── Notes.tsx        # Main notes dashboard
│   ├── services/            # API integration
│   │   └── api.ts           # Axios configuration and API calls
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # Application entry point
│   └── style.css            # Global styles with Tailwind
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── package.json             # Dependencies and scripts
```

## API Integration

The frontend is configured to communicate with your NestJS backend:

- **Base URL:** `http://localhost:3000/api`
- **Authentication:** JWT tokens stored in localStorage
- **Automatic token refresh:** Interceptors handle token inclusion and error handling

## Testing the Application

1. **Register a new user:**
   - Navigate to `http://localhost:5173`
   - You'll be redirected to login
   - Click "Register here"
   - Fill in name, email, and password (must meet security requirements)
   - You'll be automatically logged in

2. **Create notes:**
   - Click "+ New Note" button
   - Enter title and content
   - Click "Create"

3. **Edit notes:**
   - Click "Edit" on any note card
   - Modify the title or content
   - Click "Update"

4. **Delete notes:**
   - Click "Delete" on any note card
   - Confirm the deletion

5. **Logout:**
   - Click "Logout" in the navigation bar
   - You'll be redirected to login

## Password Requirements

When registering, passwords must meet these requirements:
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one symbol

## Troubleshooting

### CORS Errors
- Make sure the backend is running
- Verify CORS is enabled in `notes/src/main.ts`

### Authentication Issues
- Clear localStorage and try logging in again
- Check browser console for error messages
- Verify the backend JWT secret is configured correctly

### API Connection Issues
- Ensure backend is running on port 3000
- Check the API_URL in `frontend/src/services/api.ts`
- Verify network tab in browser dev tools

## Next Steps (Optional Enhancements)

- Add note search/filter functionality
- Add note categories/tags
- Add rich text editing
- Add note sharing capabilities
- Add dark mode toggle
- Add note export (PDF, Markdown)
- Add image attachments to notes

Enjoy your new Notes application! 📝

