'use strict';

const express = require('express');
const app = express();

app.use(express.json());

// Com4_2_1

const categories = ['funnyJoke', 'lameJoke'];

const funnyJoke = [
  {
    joke: 'Dlaczego komputer poszedł do lekarza?',
    response: 'Bo złapał wirusa!'
  },
  {
    joke: 'Dlaczego komputer nie może być głodny?',
    response: 'Bo ma pełen dysk!'
  },
  {
    joke: 'Co mówi jeden bit do drugiego?',
    response: '„Trzymaj się, zaraz się przestawiamy!”'
  }
];

const lameJoke = [
  {
    joke: 'Dlaczego programiści preferują noc?',
    response: 'Bo w nocy jest mniej bugów do łapania!'
  },
  {
    joke: 'Jak nazywa się bardzo szybki programista?',
    response: 'Błyskawiczny kompilator!'
  }
];

const jokesByCategory = {
  funnyJoke,
  lameJoke
};

// Punkt końcowy 1 (GET): /jokebook/categories
app.get('/jokebook/categories', (req, res) => {
  res.json(categories);
});

// Punkt końcowy 2 (GET): /jokebook/joke/:category LOSOWE
app.get('/jokebook/joke/:category', (req, res) => {
  const { category } = req.params;
  const jokes = jokesByCategory[category];

  if (!jokes) {
    return res.status(404).json({ error: `no jokes for category ${category}` });
  }

  const randomIndex = Math.floor(Math.random() * jokes.length);
  res.json(jokes[randomIndex]);
});

// Punkt końcowy 3 (GET): /jokebook/jokes/:category WSZYSTKIE + COUNT
app.get('/jokebook/jokes/:category', (req, res) => {
  const { category } = req.params;
  const jokes = jokesByCategory[category];

  if (!jokes) {
    return res.status(404).json({ error: `no jokes for category ${category}` });
  }

  res.json({
    category,
    count: jokes.length,
    jokes
  });
});

// Com4_2_2
app.post('/jokebook/joke/:category', (req, res) => {
  const { category } = req.params;
  const { joke, response } = req.body;
  const jokes = jokesByCategory[category];

  if (!jokes) {
    return res.status(404).json({ error: `no jokes for category ${category}` });
  }

  if (typeof joke !== 'string' || typeof response !== 'string' || !joke.trim() || !response.trim()) {
    return res.status(400).json({ error: 'Invalid joke payload. Provide "joke" and "response".' });
  }

  const newJoke = {
    joke: joke.trim(),
    response: response.trim()
  };

  jokes.push(newJoke);

  res.status(201).json({
    message: `Joke added to ${category}`,
    joke: newJoke,
    jokes
  });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});