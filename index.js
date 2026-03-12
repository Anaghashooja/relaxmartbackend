require('dotenv').config();
const express = require('express');
const connectDB = require('./dbConnection');
const centralRouter = require('./router');
const cors = require('cors');

const app = express();

// Connect to MongoDB (for products/orders later)
connectDB();

app.use(express.json());
app.use(cors());

// Use the router
app.use('/api/auth', centralRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Relax Mart Backend running on port ${PORT}`));