import express from "express";
import dotenv from 'dotenv'
import cors from "cors";
import userRouter from "./routes/user.router.js";
import bookRouter from "./routes/book.router.js";
import connectDB from "./db/db.js";
dotenv.config({
    path: "./.env"
});



const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cors(
    {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"]
    }
));


const PORT = process.env.PORT || 5000;


connectDB();
app.use("/api/users", userRouter); //http://localhost:5000/api/users/create
app.use("/api/books", bookRouter); //http://localhost:5000/api/books/register


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
