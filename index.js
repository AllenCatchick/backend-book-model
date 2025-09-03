const { initializeDatabase } = require('./db/db.connect') 
const express = require('express') 
const app = express() 
// const fs = require('fs') 
const books = require('./models/books.models')  

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json());

initializeDatabase();

// const jsonData = fs.readFileSync('booksData.json', 'utf-8')
// const booksInformation = JSON.parse(jsonData) 

function seedData() {
    try {
       for(const bookInfo of booksInformation){
          const newBook = new Book({
            title: bookInfo.title,
            author: bookInfo.author,
            publishedYear: bookInfo.publishedYear,
            genre: bookInfo.genre,
            language: bookInfo.language,
            country: bookInfo.country,
            rating: bookInfo.rating,
            summary: bookInfo.summary,
            coverImageUrl: bookInfo.coverImageUrl
        }) 
           newBook.save() 
       }
    } catch (error) {
        console.log('Error seeding data into Database', error) 
    }
} 

// seedData() 

async function createBook(newBook){
  try {
    const book = new books(newBook)
    const savedBook = await book.save() 
    return savedBook
  } catch (error) {
    throw error 
  }
}
app.post("/books", async (req, res) => {
  try {
    const book = await createBook(req.body) 
    if(book){
      res.status(200).json({message: "Book added successfully."})
    }
  } catch (error) {
    console.error("Error adding book", error)
    res.status(500).json({error: 'Failed to add book.'})
  }
}) 

async function getAllBooks(){
  try {
    const book = await books.find() 
    return book 
  } catch (error) {
    throw error 
  }
}

app.get("/books", async (req, res) => {
  try {
    const book = await getAllBooks()
    if(book){
      res.status(200).json({message: "All Books", book})
    } else {
      res.status(404).json({error: "No books found."})
    }
  } catch (error) {
    res.status(500).json({error: "Failed to fetch all books"})
  }
}) 

async function readBookByTitle(bookTitle){
  try {
    const book = await books.findOne({title: bookTitle})
    return book 
  } catch (error) {
    throw error 
  }
} 

app.get("/books/:bookTitle", async (req, res) => {
  try {
    const book = await readBookByTitle(req.params.bookTitle)
    if(book){
      res.status(200).json({message: "Book Found.", book})
    } else {
      res.status(404).json({error: "Book not found."})
    }
  } catch (error) {
    res.status(500).json({error: "Failed to find book."})
  }
}) 

async function readBookByAuthor(bookAuthor){
  try {
    const book = await books.findOne({author: bookAuthor})
    return book
  } catch (error) {
    throw error 
  }
} 

app.get("/books/author/:bookAuthor", async (req, res) => {
  try {
    const book = await readBookByAuthor(req.params.bookAuthor) 
    if(book){
      res.status(200).json({message: "Book Found", book})
    } else {
      res.status(404).json({error: "Book not found."})
    }
  } catch (error) {
    console.error("Book not available:", error)
    res.status(500).json({error: "Failed to find book."})
  }
}) 

async function readBookByGenre(bookGenre){
  try {
    const book = await books.findOne({genre: bookGenre})
    return book 
  } catch (error) {
    throw error
  }
} 

app.get("/books/genre/:bookGenre", async (req, res) => {
  try {
    const book = await readBookByGenre(req.params.bookGenre)
    if(book){
      res.status(200).json({message: "Book Found", book})
    } else {
      res.status(404).json({error: "Book not found" })
    }
  } catch (error) {
    res.status(500).json({error: "Failed to find book."})
  }
}) 

async function readBookByReleaseYear(releaseYear){
  try {
    const book = await books.find({publishedYear: releaseYear})
    return book 
  } catch (error) {
    throw error 
  }
} 

app.get("/books/publishedYear/:releaseYear", async (req, res) => {
  try {
    const book = await readBookByReleaseYear(req.params.releaseYear) 
    if(book){
      res.status(200).json({message: "Book found.", book})
    } else {
      res.status(404).json({error: "Book not found."})
    }
  } catch (error) {
    res.status(500).json({error: "Failed to find book."})
  }
}) 

async function readByIdAndUpdate(bookId, dataToUpdate){
  try {
    const book = await books.findByIdAndUpdate(bookId, dataToUpdate, {new: true})
    return book 
  } catch (error) {
    throw error
  }
}

app.post("/books/:bookId/", async (req, res) => {
  try {
    const book = await readByIdAndUpdate(req.params.bookId, req.body)
    if(book){
      res.status(200).json({message: "Book found", book})
    } else {
      res.status(500).json({error: "Book does not exist."})
    }
  } catch (error) {
    res.status(500).json({error: "Failed to find book."})
  }
}) 

async function readByTitleAndUpdate(bookTitle, dataToUpdate){
  try {
    const book = await books.findOneAndUpdate({title: bookTitle}, dataToUpdate, {new: true})
    return book 
  } catch (error) {
    throw error
  }
} 

app.post("/books/title/:bookTitle", async (req, res) => {
  try {
    const book = await readByTitleAndUpdate(req.params.bookTitle, req.body)
    if(book){
      res.status(200).json({message: "Book updated successfully.", book})
    } else {
      res.status(404).json({error: "Book does not exist."})
    }
  } catch (error) {
    res.status(500).json({error: "Failed to find and update book."})
  }
}) 

async function readByIdAndDelete(bookId){
  try {
    const book = await books.findByIdAndDelete(bookId)
    if(book){
      console.log("Deleted Book: ", book)
    }
    return book 
  } catch (error) {
    throw error 
  }
} 

app.delete("/books/id/:bookId", async (req, res) => {
  try {
    const book = await books.findByIdAndDelete(req.params.bookId)
    if(book){
      res.status(200).json({message: "Book deleted successfully.", book})
    } else {
      res.status(404).json({error: "Book not found."})
    }
  } catch (error) {
    res.status(500).json({error: "Failed to find and delete book."})
  }
})
const PORT = 3000 

app.listen(PORT, (req, res) => {
    console.log(`Server is running on PORT ${PORT}`) 
}) 

