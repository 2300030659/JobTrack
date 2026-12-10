
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const applicationRoutes = require('./routes/applicationRoutes');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/applications', applicationRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to JobTrack API',
    status: 'Server is running'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`JobTrack server running on port ${PORT}`);
});
