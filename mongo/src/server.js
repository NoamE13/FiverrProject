const express = require('express');
const cors = require('cors');

require('dotenv').config();


const connectDB = require('./config/db');
const gigRoutes = require('./routes/gigRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/gigs', gigRoutes);

app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!' });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});