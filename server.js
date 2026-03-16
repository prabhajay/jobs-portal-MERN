const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // your DB connection file
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

// Existing code
dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json()); // Parse JSON body

// Routes
app.use('/api/auth', authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/app", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);



// Test route
app.get('/', (req, res) => res.send('Server is running'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));