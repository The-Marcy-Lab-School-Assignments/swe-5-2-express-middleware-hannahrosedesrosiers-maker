const express = require('express');
const path = require('path');

const app = express();
const port = 8080;

// Data — do not modify
const quotes = [
  { id: 1, author: 'Marie Curie', topic: 'science', text: 'Nothing in life is to be feared, it is only to be understood.' },
  { id: 2, author: 'Albert Einstein', topic: 'science', text: 'Imagination is more important than knowledge.' },
  { id: 3, author: 'Carl Sagan', topic: 'science', text: 'Somewhere, something incredible is waiting to be known.' },
  { id: 4, author: 'Maya Angelou', topic: 'leadership', text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel." },
  { id: 5, author: 'Nelson Mandela', topic: 'leadership', text: "It always seems impossible until it's done." },
  { id: 6, author: 'Toni Morrison', topic: 'leadership', text: 'If you have some power, then your job is to empower somebody else.' },
  { id: 7, author: 'Plato', topic: 'philosophy', text: 'Wise men speak because they have something to say; fools because they have to say something.' },
  { id: 8, author: 'Aristotle', topic: 'philosophy', text: "The more you know, the more you realize you don't know." },
  { id: 9, author: 'Frida Kahlo', topic: 'art', text: 'I never painted dreams. I painted my own reality.' },
  { id: 10, author: 'Leonardo da Vinci', topic: 'art', text: 'Simplicity is the ultimate sophistication.' },
];

const logRoutes = (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} [${new Date().toISOString()}]`);
  next();
};

app.use(logRoutes);
app.use(express.static(path.join(__dirname, '../frontend')));

const getQuotes = (req, res) => {
  const { topic } = req.query;
  const filteredQuotes = topic ? quotes.filter(q => q.topic === topic) : quotes;
  res.json(filteredQuotes);
};

const getQuoteById = (req, res) => {
  const quote = quotes.find(q => q.id === parseInt(req.params.id));
  if (!quote) {
    return res.status(404).json({ error: `No quote with id ${req.params.id}` });
  }
  res.json(quote);
};

const handleNotFound = (req, res) => {
  res.status(404).json({ error: `Not found: ${req.originalUrl}` });
};

app.get('/api/quotes', getQuotes);
app.get('/api/quotes/:id', getQuoteById);
app.use(handleNotFound);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
