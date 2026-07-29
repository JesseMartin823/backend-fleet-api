require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const vehicleRoutes = require('./routes/vehicleRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

// Allow JSON request bodies
app.use(express.json());

// Allow requests from the Vite frontend
app.use(
    cors({
        origin: 'http://localhost:5173'
    })
);

// Vehicle API routes
app.use('/api/vehicles', vehicleRoutes);

// 404 fallback
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Global error handler must remain last
app.use(errorHandler);

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log('Connected to Fleet MongoDB');

        app.listen(PORT, () => {
            console.log(`Server is running on http://127.0.0.1:${PORT}`);
        });
    })
    .catch((error) => {
        console.log('MongoDB connection error:', error.message);
    });