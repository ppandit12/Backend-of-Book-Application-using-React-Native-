import { Router } from "express";
import { bookRegister, deleteBook, getBooks, recommendBooks } from "../controller/book.controller.js";
import { verifyUser } from "../middleware/middleware.js";
import upload from "../middleware/multer.js";

const bookRouter = Router();

bookRouter.post("/register", verifyUser, upload.single('bookImage'), bookRegister);
bookRouter.get("/", verifyUser, getBooks);
bookRouter.delete("/:id", verifyUser, deleteBook);
bookRouter.get("/recommendations", verifyUser, recommendBooks);

export default bookRouter;
