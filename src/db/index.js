import mongoose from "mongoose";

// mongoose.connect(process.env.URI)
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✔ mongo db is connected");
  } catch (error) {
    console.error("× mongo db connection error");
    console.log(error);
    console.log(error.message);
    throw error
    process.exit(1);
  }
};

export default connectDb;
