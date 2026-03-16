const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock user database (in production, use a real database)
const users = new Map();
const ragQueries = [];

// Mock authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  // Simple token validation (in production, use JWT)
  if (token.startsWith('mock-token-')) {
    const userId = token.split('-')[2];
    req.user = { id: userId, name: 'Test User' };
    next();
  } else {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// RAG Query Endpoint
app.post('/api/rag/query', authenticateToken, async (req, res) => {
  try {
    const { question } = req.body;
    const userId = req.user.id;

    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    console.log(`RAG Query from user ${userId}: ${question}`);

    // For now, return a mock response
    // In production, this would call the actual RAG system
    const mockAnswer = await getMockRAGResponse(question);

    // Save query to database
    const queryRecord = {
      id: Date.now().toString(),
      userId,
      query: question,
      response: mockAnswer,
      timestamp: new Date().toISOString(),
      softwareUsed: 'RAG'
    };

    ragQueries.push(queryRecord);

    res.json({
      answer: mockAnswer,
      timestamp: queryRecord.timestamp
    });

  } catch (error) {
    console.error('RAG Query Error:', error);
    res.status(500).json({ error: 'Failed to process query' });
  }
});

// Get user's RAG query history
app.get('/api/rag/history', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const userQueries = ragQueries.filter(q => q.userId === userId);
  res.json(userQueries);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mock RAG response function
async function getMockRAGResponse(question) {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 1000));

  const responses = [
    "Based on the indexed knowledge base, I found that this relates to advanced document processing and retrieval systems.",
    "The RAG system indicates that this topic involves semantic search and AI-powered content generation.",
    "According to the knowledge base, this appears to be connected to machine learning and natural language processing.",
    "The retrieved documents suggest this involves information retrieval and augmented generation techniques."
  ];

  return responses[Math.floor(Math.random() * responses.length)] + 
    ` Here's a detailed answer to your question: "${question}". This response was generated using the RAG pipeline from the /hii folder implementation.`;
}

// Future: Integration with actual RAG system
async function getRealRAGResponse(question) {
  return new Promise((resolve, reject) => {
    // This would integrate with the Flask RAG app
    // For now, we'll simulate it
    
    // Option 1: Call Flask app directly
    const flaskProcess = spawn('python', [
      path.join(__dirname, '../../hii/DocuAi-master (1)/DocuAi-master/app.py'),
      '--query', question
    ]);

    let output = '';
    flaskProcess.stdout.on('data', (data) => {
      output += data.toString();
    });

    flaskProcess.stderr.on('data', (data) => {
      console.error('Flask Error:', data.toString());
    });

    flaskProcess.on('close', (code) => {
      if (code === 0) {
        try {
          const result = JSON.parse(output);
          resolve(result.response);
        } catch (e) {
          reject(new Error('Failed to parse RAG response'));
        }
      } else {
        reject(new Error('RAG process failed'));
      }
    });

    // Timeout after 30 seconds
    setTimeout(() => {
      flaskProcess.kill();
      reject(new Error('RAG query timeout'));
    }, 30000);
  });
}

app.listen(PORT, () => {
  console.log(`RAG API Server running on port ${PORT}`);
  console.log('Available endpoints:');
  console.log('  POST /api/rag/query - Query the RAG system (protected)');
  console.log('  GET  /api/rag/history - Get user query history (protected)');
  console.log('  GET  /api/health - Health check');
});
