import dotenv from "dotenv";
import connectDb from "./db/index.js";
import app from "./app.js";
dotenv.config({
  path: "./.env",
});

const port = process.env.PORT || 3000;

connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`app listening on port http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.log("Mongo DB connection error",error);
    console.log(error.message);
    console.log(error);
    throw error
    
  });

