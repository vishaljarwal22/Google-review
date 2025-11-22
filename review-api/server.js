const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const reviewRoutes = require('./routes/reviewRoutes');


const app = express();
const PORT = 3000;

// Connect MongoDB
connectDB();

// Middleware
app.use(bodyParser.json());
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// Routing
app.use('/api', reviewRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
