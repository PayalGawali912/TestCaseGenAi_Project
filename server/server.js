import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import app from './src/App/App.js';
import connectDb from './src/config/db.js';
import brdRoutes from "./src/routes/BRDRoute.js"
import requirementRoutes from "./src/routes/RequirementRoute.js"

import testCaseRoutes from './src/routes/TestCaseRoute.js';

import authRoute from './src/routes/AuthRoute.js';
import cookieParser from 'cookie-parser';
dotenv.config();
connectDb()


app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());



// app.get('/', (req, res) => {
//     res.send('TestGenAI Backend is running!');
// });

app.use('/api/brd', brdRoutes);

// Requirement Routes
app.use('/api/requirements', requirementRoutes);

// TestCase Routes
app.use('/api/testcases', testCaseRoutes);

// Authentication Routes
app.use('/api/auth', authRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});