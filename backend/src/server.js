const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDB = require('./config/db');
const articleRoutes = require('./routes/articleRoutes');
const userRoutes = require('./routes/userRoutes');

// [S3] Load environment variables from .env BEFORE anything else
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// [S7] CORS: authorize the Vite React client (port 5173) to call this API (port 5000)
app.use(
  cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] })
);

// [S1] Mandatory middleware: parses the raw JSON body stream into req.body
app.use(express.json());

// [S1] Tiny request logger (keeps every Postman / React call traceable)
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// [S2] Mount the modular SoC routers (routes/ + controllers/)
app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'MERN Portal API - operational',
    coverage: 'Sessions 1-8'
  });
});

// [S3] Connect to MongoDB Atlas FIRST, then start listening
(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`MERN server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Critical server startup error:', err.message);
    process.exit(1);
  }
})();
