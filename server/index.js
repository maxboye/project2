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
    const {title} = req.body

    const existingGame = await Game.findOne({ 
      title: { $regex: new RegExp(`^${title}$`, 'i') } 
    });

    if (existingGame) {
      console.log(`Game "${title}" exists. Forwarding to update...`);
      
      const updatedGame = await Game.findByIdAndUpdate(
        existingGame._id, 
        req.body,        
        { 
          new: true,          
          runValidators: true 
        }
      );
    }
    const newGame = new Game(req.body);
    await newGame.save();
    res.status(201).json(newGame);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/games', async (req, res) => {
  try {
    const updatedGame = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        overwrite: true,
        runValidators: true

    })

    if (!updatedGame) {
      return res.status(404).json({ error: "Game not found" });
    }
    
    res.status(200).json(updatedGame);
  } catch(err) {
    res.status(500).json({error: err.message})
  }

 
})

app.patch('/api/games/:id', async (req, res) => {
  try {

      const updatedGame = await Game.findByIdAndUpdate(
      
      req.params.id,
      req.body,
      {
        new: true,
    })
  
    res.status(200).json(updatedGame);
  } catch(err) {
    res.status(500).json({error: err.message})
  }


})

app.delete('/api/games/:id', async (req, res) => {
  try {

    const deletedGame = await Game.findByIdAndDelete(req.params.id);
    
    if (!deletedGame) {
      return res.status(404).json({ error: "Game not found" });
    }
    
    res.status(200).json({ message: "Game successfully deleted", deletedGame });

  } catch (err) {
    res.status(500).json({error: err.message})
  }

})

// Database Connection
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log("DB Connection Error:", err));