const express = require('express');
const mongoose = require('mongoose');

const vehicleRoutes = require('./routes/vehicleRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 5000;

app.use(express.json());

app.use('/api/vehicles', vehicleRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

app.use(errorHandler);

mongoose
    .connect('mongodb://127.0.0.1:27017/fleetDB')
    .then(() => {
        console.log('Connect to Fleet MongoDB');

        app.listen(PORT, () => {
            console.log(`Server is running on http://127.0.0.1:${PORT}`);
        });
    })

    .catch((error) => {
        console.log('MongoDB connection error:', error.message);
    });