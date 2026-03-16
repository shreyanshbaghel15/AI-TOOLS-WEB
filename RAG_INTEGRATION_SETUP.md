# RAG Tool Integration Setup

This document explains how to run the complete RAG integration for SoftForge AI.

## Files Created/Modified

### Frontend Changes
- ✅ Added RAG tool to `src/app/store/mockData.ts`
- ✅ Created `src/app/pages/RAGToolPage.tsx` 
- ✅ Added route in `src/app/routes.tsx`
- ✅ Updated Dashboard to feature RAG tool

### Backend Changes  
- ✅ Created `server.js` - Express API server
- ✅ Created `backend-package.json` - Backend dependencies

## Setup Instructions

### 1. Install Backend Dependencies
```bash
cd "c:/Users/Shreyansh Singh/Downloads/Build website with details"
npm install --prefix . express cors
# Or manually install from backend-package.json
```

### 2. Start Backend Server
```bash
cd "c:/Users/Shreyansh Singh/Downloads/Build website with details"
node server.js
```
The server will run on http://localhost:3001

### 3. Start Frontend Development Server
```bash
cd "c:/Users/Shreyansh Singh/Downloads/Build website with details"
npm run dev
```
The frontend will run on http://localhost:5173 (or similar)

## API Endpoints

### POST /api/rag/query
**Protected endpoint** - Requires Authorization header

Request:
```json
{
  "question": "What is RAG?"
}
```

Headers:
```
Authorization: Bearer mock-token-user123
Content-Type: application/json
```

Response:
```json
{
  "answer": "RAG stands for Retrieval-Augmented Generation...",
  "timestamp": "2024-03-07T12:00:00.000Z"
}
```

### GET /api/rag/history
Get user's query history (protected)

### GET /api/health
Health check endpoint

## User Flow

1. **Login** → Get authenticated session
2. **Dashboard** → See RAG tool in Featured Software  
3. **Click RAG** → Navigate to `/software/rag`
4. **Ask Question** → Submit query to RAG system
5. **Get Response** → View AI-generated answer
6. **View History** → See conversation history

## Integration with Existing RAG System

The current implementation uses mock responses. To integrate with the actual RAG system in `/hii/DocuAi-master (1)/DocuAi-master/app.py`:

1. Update the `getRealRAGResponse()` function in `server.js`
2. Configure proper environment variables for the Flask app
3. Set up communication between Express and Flask servers

## Security Notes

- Currently using mock token authentication
- In production, implement proper JWT tokens
- All RAG endpoints are protected
- User queries are stored in memory (upgrade to database)

## Next Steps

1. ✅ Basic integration complete
2. 🔄 Connect to real RAG pipeline
3. 🔄 Implement proper database storage  
4. 🔄 Add file upload capabilities
5. 🔄 Enhanced error handling
