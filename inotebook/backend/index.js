// backend/index.js or backend/app.js
const express = require('express');
const connectToMongo = require('./db');
const cors = require('cors');

const app = express();
const port = 5000;

// Connect to MongoDB
connectToMongo();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

// Start server
app.listen(port, () => {
  console.log(`iNotebook backend listening at http://127.0.0.1:${port}`);
});
