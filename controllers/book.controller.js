const Book = require('../models/book.model');

async function createBook(req, res) {
  try {
    const book = new Book(req.body);
    const result = await book.save();

    res.status(201).json({
      message: 'berhasil menambahkan buku',
      data: result
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}

async function getAllBooks(req, res) {
  try {
    const books = await Book.find();

    res.status(200).json({
      message: 'berhasil mengambil semua buku',
      data: books
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}

async function getOneBook(req, res) {
  try {
    const id = req.params.id;

    const book = await Book.findById(id);

    res.status(200).json({
      message: 'berhasil mengambil satu buku',
      data: book
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}

async function updateBook(req, res) {
  try {
    const id = req.params.id;

    const book = await Book.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: 'berhasil update buku',
      data: book
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}

async function deleteBook(req, res) {
  try {
    const id = req.params.id;

    const book = await Book.findByIdAndDelete(id);

    res.status(200).json({
      message: 'berhasil menghapus buku',
      data: book
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}

module.exports = {
  getAllBooks,
  getOneBook,
  createBook,
  updateBook,
  deleteBook
};