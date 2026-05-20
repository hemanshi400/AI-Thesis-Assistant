const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const connectDb = require('./utils/db');
const generateRoutes = require('./routes/generateRoutes');
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const citationRoutes = require('./routes/citationRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/generate', generateRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/citations', citationRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Research & Thesis Assistant backend is running' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error', message: err.message || 'Unexpected error' });
});

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend listening on http://localhost:${PORT}`);
      console.log('Connected to MongoDB');
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error);
    app.listen(PORT, () => {
      console.log(`Backend listening on http://localhost:${PORT} (database unavailable)`);
      console.log('Proceeding without MongoDB; auth/project routes may be limited.');
    });
  });
