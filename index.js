const express = require('express');
const app = express();

const connectDB = require('./Config/Database');
const userRoutes = require('./Routes/userRoutes');
require('dotenv').config();

// connect to database
connectDB();

// middleware
app.use(express.json());

// routes
app.use('/api/users', userRoutes);

// start server
const PORT = process.env.PORT || 3500;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});