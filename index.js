const express = require('express');
const mongose = require('mongoose');
const article = require('./models/article');
require('dotenv').config();


const app = express();
const port = 3000;
// Middleware to parse JSON bodies
app.use(express.json());

// Build MongoDB connection string from environment variables
const mongoUri = process.env.MONGODB_URI || `mongodb+srv://${encodeURIComponent(process.env.MONGO_USERNAME || '')}:${encodeURIComponent(process.env.MONGO_PASSWORD || '')}@${process.env.MONGO_HOST || ''}/${process.env.MONGO_DBNAME || ''}?retryWrites=true&w=majority&appName=${encodeURIComponent(process.env.MONGO_APPNAME || '')}`;
mongose.connect(mongoUri)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB...', err));



app.post('/addArticle', async (req, res) => {
    const { title, content, author, image } = req.body;

    const newArticle = new article({
        title,
        content,
        author,
        image
    });

    try {
        const savedArticle = await newArticle.save();
        res.status(201).json(savedArticle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// read all articles
app.get('/getAllArticles', async (req, res) => {
    try {
        const articles = await article.find();
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// increment count of likes
app.put('/incrementLikesCount', async (req, res) => {
    const likes = req.query.likesCount;
    const articaleID = req.query.articaleID;
    try {
        article.findByIdAndUpdate(articaleID, { likesNumber: likes }, { new: true })
            .then(updatedArticle => {
                res.status(200).json(updatedArticle);
            })
            .catch(err => {
                res.status(400).json({ message: err.message });
            });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }

});

// Sample route
app.get('/', (req, res) => {
    res.send('hossam Ahmed Mahmoud');
});

app.get('/hello', (req, res) => {
    res.send('Hello from the /hello route!');
});

app.get('/numbers', (req, res) => {
    let number = '';
    for (let i = 0; i < 100; i++) {
        number += i + ' - ';

    }

    res.send(`the number is = ${number} `);
});

app.get('/sumNumbers/:number1/:number2', (req, res) => {
    let num1 = req.params.number1;
    let num2 = req.params.number2;
    const total = Number(num1) + Number(num2);
    res.send(`the total summition is = ${total}`)
});


app.get('/sumNumbers2', (req, res) => {
    const total = Number(req.body.num1) + Number(req.body.num2);

    const m = new Map([
        ["name", req.body.name],
        ["num1", req.body.num1],
        ["num2", req.body.num1],
        ["totla", total]

    ]);
    res.send(Object.fromEntries(m));
});


app.post('/addComment', (req, res) => {
    res.send('app post successfuly ');
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});