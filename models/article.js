const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const articleSchema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, required: true },
    likesNumber: { type: Number, default: 0 },
    date: { type: Date, default: Date.now },
    image : { type: String , required: false }
});

const Article = mongoose.model('Article', articleSchema);
module.exports = Article;
