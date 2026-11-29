
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Connect to MongoDB Atlas
    const connection = await mongoose.connect(
      process.env.MONGO_URI
    );

    // Connection success message
    console.log(
      "MongoDB Connected Successfully: " +
      connection.connection.host
    );

  } catch (error) {
    // Connection error message
    console.log(
      "MongoDB Connection Failed:",
      error.message
    );

    process.exit(1);
  }
};

// Export database connection function
module.exports = connectDB;
