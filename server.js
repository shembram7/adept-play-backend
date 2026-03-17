const express = require('express');
const admin = require('firebase-admin');
const cors = require('cors');
require('dotenv').config();

// Initialize Firebase Admin with placeholder for now
try {
  const serviceAccount = require('./firebase-admin.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  console.log("Firebase Admin initialized");
} catch (error) {
  console.log("Failed to initialize Firebase Admin. Ensure firebase-admin.json is valid.", error.message);
}

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/wallet', require('./routes/wallet'));
app.use('/api/tournaments', require('./routes/tournaments'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/withdrawal', require('./routes/withdrawal'));
app.use('/api/admin', require('./routes/admin'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
