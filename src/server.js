const app = require('./app');
const { connectDB } = require('./config/database');
const setupDatabase = require('./db/setup');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Setup database
    await setupDatabase();

    // Connect to database
    await connectDB();

    // Start server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();