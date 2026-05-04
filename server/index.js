const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
import gameSchema from './schema/gameSchema';


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// The "Hello World" Route
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello from the MERN Server!" });
});

// Database Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log("DB Connection Error:", err));


  const Game = require('./models/Game'); 

tasks = []

// READ: Get all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find(); 
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const Game = mongoose.model('Game', gameSchema);

app.post('/api/games', async (req, res) => {
  try {
    const newGame = new Game({ title: req.body.title });
    await newGame.save();
    res.status(201).json(newGame);
  } catch (err) {
    res.status(500).json({ error: "Failed to save game" });
  }
});
