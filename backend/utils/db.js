const mongoose = require('mongoose');
const dns = require('dns');

const connectDb = async () => {
  const uri = process.env.MONGODB_URI;

  if (uri && (uri.includes('<db_password>') || uri.includes('<password>'))) {
    throw new Error(
      'Invalid MONGODB_URI: replace <db_password> with your actual database password in backend/.env.'
    );
  }

  if (uri && uri.startsWith('mongodb+srv://')) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }

  const connectionUri = uri || 'mongodb://127.0.0.1:27017/ai-thesis-assistant';

  if (!uri) {
    console.warn(
      'MONGODB_URI not set; falling back to local MongoDB at mongodb://127.0.0.1:27017/ai-thesis-assistant'
    );
  }

  await mongoose.connect(connectionUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });

  const target = connectionUri.includes('127.0.0.1') ? 'local MongoDB' : 'MongoDB cluster';
  console.log(`Connected to ${target}`);
};

module.exports = connectDb;
