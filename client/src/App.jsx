import { act, useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';


function Title() {
  return (
    <div className='title'>
      <h2>Board Game Intellectual</h2>
    </div>
  );
}

function SubmitGame({ formData, setFormData, onSubmit }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    console.log(formData)
  };

  return (
    <div className="submit-section">
      <h3>Add a New Game</h3>
      <label>
        Game Name:
        <input type='text' name="title" value={formData.title} onChange={handleChange} />
      </label>

      <p>
        Genre:
        {['strategy', 'party', 'skill', 'war'].map(genre => (
          <label key={genre}>
            <input type="radio" name="genre" value={genre} onChange={handleChange} />
            {genre.charAt(0).toUpperCase() + genre.slice(1)}
          </label>
        ))}
      </p>

      <p>
        Min Players:
        <input type="number" name='minPlayers' min={1} onChange={handleChange} />
      </p>
      
      <p>
        Max Players:
        <input type="number" name='maxPlayers' min={1} onChange={handleChange} />
      </p>

      <p>
        Min Playtime:
        <input type="number" name='playtime' min={1} onChange={handleChange} />
      </p>
      <p>
        Description
        <input type="string" name="description" onChange={handleChange} />
      </p>

      <button onClick={onSubmit}>Add Game</button>
    </div>
  );
}

function GameBoxImage({ index, title, onClick, isFavorited, handleFavoriteClick}) {
  return (
    <div className='gameBoxImage' onClick={onClick}>
      <div className='gameBoxImageText'>
        <p>{title}</p>
      </div>
      <button 
        className={isFavorited ? 'favoriteButtonOn' : 'favoriteButtonOff'} 
        onClick={(e) => handleFavoriteClick(e, index)}
      />
    </div>
  );
}

function GameBox({dbGames, setGameData, onToggleFavorite}) {

  const [games, setGames] = useState([]);

  const favorites = dbGames.filter(g => g.isFavorited);
  const others = dbGames.filter(g => !g.isFavorited);
  const warGames = others.filter(g => g.genre === "war");
  const partyGames =  others.filter(g => g.genre === "party");
  const strategyGames = others.filter(g => g.genre === "strategy");
  const skillGames =  others.filter(g => g.genre === "skill");

  useEffect(() => {

    const initializedGames = dbGames.map((game, index) => ({
      ...game,
      gameIndex: index 
    }));
    
    setGames(initializedGames);
  }, [dbGames]); 

 
return (
    <div className='gameBox'>
      <h2>Favorites</h2>
      {favorites.map(game => (
        <GameBoxImage 
          key={game._id} 
          {...game} 
          handleFavoriteClick={(e) => {
            e.stopPropagation(); // Stop from selecting the game when clicking the heart
            onToggleFavorite(game._id, game.isFavorited);
          }} 
          onClick={() => setGameData(game)} 
        />
      ))}
      
      <h2>War Games</h2>
      {warGames.map(game => (
        <GameBoxImage 
          key={game._id} 
          {...game} 
          handleFavoriteClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(game._id,game.isFavorited);
          }} 
          onClick={() => setGameData(game)} 
        />
      ))}
      <h2>Party Games</h2>
      {partyGames.map(game => (
        <GameBoxImage 
          key={game._id} 
          {...game} 
          handleFavoriteClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(game._id, game.isFavorited);
          }} 
          onClick={() => setGameData(game)} 
        />
      ))}
      <h2>Strategy Games</h2>
      {strategyGames.map(game => (
        <GameBoxImage 
          key={game._id} 
          {...game} 
          handleFavoriteClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(game._id, game.isFavorited);
          }}
          onClick={() => setGameData(game)} 
        />
      ))}
      <h2>Skill Games</h2>
      {skillGames.map(game => (
        <GameBoxImage 
          key={game._id} 
          {...game} 
          handleFavoriteClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(game._id, game.isFavorited);
          }} 
          onClick={() => setGameData(game)} 
        />
      ))}
    </div>
  );
}

function GameInfo({ title, genre, minPlayers, maxPlayers, playtime, onDelete, activeGame, description}) {

  if (activeGame) {
  return (
    <div className='gameInfo'>
      <h2>{title}</h2>
      <h4 style={{textTransform: 'capitalize'}}>Genre: {genre} </h4>
      <h4>Min Players: {minPlayers}</h4>
      <h4>Min Players: {maxPlayers}</h4>
      <h4>Min Playtime: {playtime || 'UNDEFINED'}mins</h4>
      <h4>Description: {description}</h4>

       <button onClick={onDelete}>
        Delete Game
      </button>
    </div>
  );
} else {
  return (
    <div className='gameInfo'>
      <h2>No Game Selected</h2>
    </div>
  );
}

}

// --- MAIN APP ---

function App() {
  
  const [mongoGames, setMongoGames] = useState([]);

  const [activeGame, setActiveGame] = useState(null);
  const [formData, setFormData] = useState({ title: '', genre: '', minPlayers: 1, maxPlayers: 1, playtime: 0, description: ""});


  useEffect(() => {
    axios.get('http://localhost:5000/api/games')
      .then(res => {
        const backendGames = res.data;
        setMongoGames(backendGames);
        console.log (res.data);

        if (backendGames.length > 0) {
          setActiveGame(backendGames[0]);
        }
  
      })
      .catch((err) => {
        console.error("Error fetching from MongoDB:", err);
      });
  }, []);

  const handleAddGame = async (e, title) => {
    try {
      const response = await axios.post('http://localhost:5000/api/games', formData);
      console.log("Success!", response.data);
      alert("Game added successfully!");

      setFormData({ title: '', genre: '', minPlayers: 1, maxPlayers: 1 }); 
    } catch (error) {
      console.error("Error sending data:", error.response?.data || error.message);
    }
  };

  const handleDeleteClick = async(id) => {
    console.log("Debugging click values -> ID:", id);
    try {
      await axios.delete(`http://localhost:5000/api/games/${id}`)
      setMongoGames(prevGames => prevGames.filter(game => game._id !== id));
      setActiveGame(null)
    } catch (error) {
      console.error("Failed to delete the game from the database:", error);
      alert("Could not delete the game. Please try again.");

    }
  }

  const toggleFavorite = async(id, currentFavoriteStatus) => {

    const updatedGames = mongoGames.map(game => 
      game._id === id ? { ...game, isFavorited: !game.isFavorited, } : game
    );
    setMongoGames(updatedGames);
      try {
        const response = await axios.patch(`http://localhost:5000/api/games/${id}`, {
          isFavorited: !currentFavoriteStatus 
        });

        console.log("Patched successfully:", response.data);
        
        setMongoGames(prevGames => 
          prevGames.map(game => game._id === id ? response.data : game)
        );

  
      } catch (error) {
        console.error("PATCH request failed:", error);
      }
    
    
    if (activeGame && activeGame._id === id) {
      setActiveGame({ ...activeGame, isFavorited: !activeGame.isFavorited });
    }
  };

  return (
    <div className="App">
      <Title />
      <div className='main'>
        <GameBox dbGames={mongoGames} setGameData={setActiveGame} onToggleFavorite={toggleFavorite} />
        <GameInfo 
            title={activeGame?.title} 
            genre={activeGame?.genre} 
            minPlayers={activeGame?.minPlayers} 
            maxPlayers={activeGame?.maxPlayers} 
            playtime={activeGame?.playtime} 
            onDelete={() => handleDeleteClick(activeGame?._id)}
            activeGame={activeGame}
            description={activeGame?.description}
          />

          <SubmitGame 
        formData={formData} 
        setFormData={setFormData} 
        onSubmit={handleAddGame} 
      />
      </div>
      
    
      
  
    </div>
  );
}

const handleUpdateGame = async (gameId, updatedFields) => {
  try {
    const response = await axios.patch(`http://localhost:5000/api/games/${gameId}`, updatedFields);
    console.log("Game updated in Mongo:", response.data);
  } catch (error) {
    console.error("Error updating game:", error);
  }
};


export default App;