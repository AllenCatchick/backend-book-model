const mongoose = require('mongoose')  

const bookInfoSchema = new mongoose.Schema({
    title: String,
    author: String,
    publishedYear: Number,
    genre: [{
        type: String,
        enum: ["Fiction", "Historical", "Romance", "Non-Fiction", "Thriller", "Mystery", "Fantasy", "Self-help", "Business", "Autobiography"] 
    }],
    language: String,
    country: String,
    rating: Number,
    summary: String,
    coverImageUrl: String,
}) 


const bookData = mongoose.model('bookData', bookInfoSchema) 

module.exports = bookData 