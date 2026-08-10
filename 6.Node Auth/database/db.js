const mongoose = require("mongoose");
const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connected to database successfully");
  } catch (error) {
    console.log("MongoDB connection failed",error);
    process.exit(1);
  }
};
module.exports=connectToDB;