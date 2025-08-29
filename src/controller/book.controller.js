import Book from "../model/book.model.js";
import cloudinary from '../lib/cloudinary.js';
import fs from "fs";

export const bookRegister = async (req, res) => {
  try {
    const { title, caption, rating } = req.body;
    const file = req.file; // populated by upload.single('bookImage')

    if (!title || !caption || !rating || !file) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const uploadResponse = await cloudinary.uploader.upload(file.path, { folder: 'books' });
    if (!uploadResponse) {
      return res.status(500).json({ message: 'Image upload failed' });
    }

    // cleanup local temp file
    fs.unlinkSync(file.path);

    const newBook = new Book({
      title,
      caption,
      rating,
      bookImage: uploadResponse.secure_url,
      user: req.user._id,
    });

    await newBook.save();
    return res.status(201).json({ message: 'Book registered successfully', newBook });
  } catch (error) {
    console.error('Error registering book:', error);
    return res.status(500).json({ message: 'Internal server error while registering book' });
  }
};

export const getBooks = async (req,res)=>{
    try {
        const page = req.query.page || 1;
        const limit = req.query.limit || 5;
        const skip = (page - 1) * limit;

        const books = await Book.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .populate('user', 'name profileImage');

            const totalBooks = await Book.countDocuments();
        res.status(200).json({ books, totalPages: Math.ceil(totalBooks / limit) });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error while fetching books" });
    }
}

export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id, 
    });

    if (!book) return res.status(404).json({ message: "Book not found or unauthorized" });

    res.status(200).json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete book" });
  }
};



export const recommendBooks = async (req, res) => {
  try {
    const userId = req.user.id; 
    const books = await Book.find({ user: userId }).sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch recommendations" });
  }
};