const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));

const authRoutes = require('./routes/authRoutes');
const securityRoutes = require('./routes/securityRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/security', securityRoutes);

const PORT = 5005;
app.listen(PORT, '0.0.0.0', () => {
    console.log("Zero Trust Backend Uplink Active on Port 5005");
});
