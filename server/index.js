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

// Models
// 2. FIX: Consolidate Game model declaration. 
// Check if the model exists already to prevent "OverwriteModelError"
const Game = mongoose.models.Game || mongoose.model('Game', gameSchema);

// 3. FIX: You need to define or import Task if you plan to use it
// const Task = require('./models/Task'); 

// Routes
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello from the MERN Server!" });
});

// READ: Get all games (Changed from 'tasks' to 'games' for consistency)
app.get('/api/games', async (req, res) => {
  try {
    const games = await Game.find(); 
    res.status(200).json(games);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE: Post a new game
app.post('/api/games', async (req, res) => {
  try {
    // 4. FIX: Use req.body directly or destructure it
    const newGame = new Game({ title: req.body.title });
    await newGame.save();
    res.status(201).json(newGame);
  } catch (err) {
    res.status(500).json({ error: "Failed to save game" });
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