# Exam Matrix Creator

## Overview
A full-stack web application for educators to create exam matrices based on cognitive levels (Recognition, Understanding, Application) with automated AI-powered question generation and cloud storage capabilities.

## Project Purpose
This application helps teachers create structured exam matrices following Bloom's taxonomy, automatically generate questions using Google Gemini AI, and manage exam templates through Firebase cloud storage. It streamlines the exam creation process with automated scoring and Excel export functionality.

## Recent Changes (November 4, 2025)
- ✅ Implemented complete backend with Express.js
- ✅ Integrated Google Gemini AI for automatic question generation
- ✅ Added Firebase Admin SDK for cloud storage
- ✅ Created Excel export functionality using ExcelJS
- ✅ Built API endpoints for all features (AI generation, Firebase CRUD, file export/import)
- ✅ Connected frontend React components with backend APIs
- ✅ Added GenerateQuestionsModal component for AI-powered question creation
- ✅ Implemented proper error handling and user feedback with toast notifications
- ✅ Fixed security issues: sanitized error messages, added request validation, Firebase initialization guards

## Architecture

### Frontend (React + TypeScript + Tailwind CSS)
- **Pages**: Home.tsx - Main application interface
- **Components**:
  - Header: Application title and theme toggle
  - ControlPanel: Action buttons for all features
  - TopicsList: Manage exam topics
  - MatrixGrid: Interactive exam matrix with click-to-edit cells
  - SummaryTable: Display total questions and scores by level
  - CellDetailModal: Edit individual matrix cells
  - GenerateQuestionsModal: AI-powered question generation interface
  - TopicModal, ScoreSettingsModal: Configuration dialogs
- **Styling**: Material Design-inspired with purple primary color (#5D5CDE), dark/light theme support
- **State Management**: React useState hooks for local state

### Backend (Express + TypeScript)
- **Server Modules**:
  - `server/lib/gemini.ts`: Google Gemini AI integration for question generation
  - `server/lib/firebase.ts`: Firebase Admin SDK for cloud storage operations
  - `server/lib/excel.ts`: ExcelJS for matrix export to Excel format
  - `server/routes.ts`: API endpoints for all features
  - `server/storage.ts`: In-memory storage interface for matrix data
- **API Endpoints**:
  - `/api/matrices`: CRUD operations for matrices (GET, POST, PUT, DELETE)
  - `/api/generate-questions`: AI-powered question generation
  - `/api/export/excel`: Export matrix to Excel file
  - `/api/firebase/*`: Cloud storage operations (save, load, update, delete)
  - `/api/import/json`: Import matrix from JSON file

### Shared Types
- `shared/schema.ts`: Common TypeScript types and Zod schemas for type safety

## Key Features
1. **Matrix Creation**: Define exam topics and assign questions across cognitive levels
2. **AI Question Generation**: Use Google Gemini to automatically generate questions based on topic, level, and specifications
3. **Cloud Storage**: Save and load matrices from Firebase Firestore
4. **Excel Export**: Export matrices to professional Excel spreadsheets
5. **Score Configuration**: Customize percentage weights for each cognitive level
6. **Dark/Light Theme**: User-selectable theme with persistent preference
7. **Responsive Design**: Works on desktop and mobile devices

## Environment Configuration

### Required Environment Variables
- `GEMINI_API_KEY`: Google Gemini API key for question generation
  - Get from: https://makersuite.google.com/app/apikey
  - Required for AI features to work
  
- `FIREBASE_SERVICE_ACCOUNT`: Firebase Admin SDK service account JSON
  - Get from: Firebase Console → Project Settings → Service Accounts
  - Required for cloud storage features
  - Format: stringified JSON object

- `SESSION_SECRET`: Secret for session management (auto-configured)

### Optional Configuration
- API endpoints return helpful error messages when environment variables are missing
- Firebase features return 503 with configuration guidance if not set up
- Gemini AI features show clear error messages directing to API key setup

## Technology Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js, Node.js, TypeScript
- **AI**: Google Gemini 1.5 Flash
- **Cloud Storage**: Firebase Firestore (via Admin SDK)
- **File Processing**: ExcelJS for Excel generation, Multer for file uploads
- **Validation**: Zod for schema validation
- **State Management**: TanStack Query (React Query)
- **Routing**: Wouter
- **Build Tool**: Vite

## Development
- Run `npm run dev` to start both frontend and backend servers
- Frontend served on port 5000 via Vite
- Backend API on same port via Express
- Hot module replacement enabled for rapid development

## User Preferences
- Material Design-inspired UI
- Purple primary color scheme (#5D5CDE)
- Inter font for UI text, JetBrains Mono for data display
- Vietnamese language interface
- Clean, professional design for educational use

## Data Model
```typescript
interface CellData {
  multipleChoice: number;     // Trắc nghiệm 4 đáp án (0.25 điểm/câu)
  trueFalse: number;          // Đúng/sai 4 ý (1 điểm/câu)
  essay: number;              // Tự luận (1 điểm/câu)
  questionPosition?: string;  // VD: "Câu 1-5"
  specification?: string;     // Yêu cầu cần đạt
}

interface ScoreSettings {
  knowledge: number;          // % điểm cho Nhận biết
  comprehension: number;      // % điểm cho Thông hiểu
  application: number;        // % điểm cho Vận dụng
}
```

## Known Issues & Limitations
- Firebase and Gemini AI features require API keys to be configured
- Currently uses in-memory storage for local matrices (data lost on server restart)
- File uploads limited by Multer configuration
- No user authentication system (uses demo user ID for Firebase)

## Future Enhancements
- User authentication and authorization
- Persistent database storage (PostgreSQL)
- Question bank management
- Template sharing between users
- PDF export functionality
- Multi-language support
