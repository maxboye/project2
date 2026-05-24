const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();



// 1. FIX: Use require instead of import (unless using "type": "module" in package.json)
const gameSchema = require('./schema/gameSchema'); 

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


const Game = mongoose.models.Game || mongoose.model('Game', gameSchema);


app.get('/api/hello', (req, res) => {

  res.json({ message: "Hello from the MERN Server!" });
});


app.get('/api/games', async (req, res) => {
  try {
    
    const games = await Game.find(); 
    console.log(games)
    res.status(200).json(games);


  } catch (err) {
    console.log(err)
    res.status(500).json({ error: err.message });
  }
});


app.post('/api/games', async (req, res) => {
  try {
    const newGame = new Game(req.body);
    await newGame.save();
    res.status(201).json(newGame);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Database Connection
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log("DB Connection Error:", err));