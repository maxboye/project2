import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

// --- COMPONENTS ---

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

      <label>
        Min Players:
        <input type="number" name='minPlayers' min={1} onChange={handleChange} />
      </label>
      
      <label>
        Max Players:
        <input type="number" name='maxPlayers' min={1} onChange={handleChange} />
      </label>

      <button onClick={onSubmit}>Add Game</button>
    </div>
  );
}

function GameBoxImage({ index, title, onClick, isFavorited, handleFavoriteClick }) {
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

function GameBox({ setGameData }) {
  const initialGames = Array.from({ length: 7 }, (_, i) => ({
    ...getGameData({ gameIndex: i }),
    isFavorited: false,
    gameIndex: i
  }));

  const [games, setGames] = useState(initialGames);

  const handleFavoritedChange = (e, index) => {
    e.stopPropagation();
    const nextGames = games.map((game, i) => 
      i === index ? { ...game, isFavorited: !game.isFavorited } : game
    );
    setGames(nextGames);
  };

  const favorites = games.filter(g => g.isFavorited);
  const others = games.filter(g => !g.isFavorited);

  return (
    <div className='gameBox'>
      <h2>Favorites</h2>
      {favorites.map(game => (
        <GameBoxImage key={game.gameIndex} {...game} handleFavoriteClick={handleFavoritedChange} onClick={() => setGameData(game)} />
      ))}
      <h2>Other Games</h2>
      {others.map(game => (
        <GameBoxImage key={game.gameIndex} {...game} handleFavoriteClick={handleFavoritedChange} onClick={() => setGameData(game)} />
      ))}
    </div>
  );
}

function GameInfo({ title, ingredients, instructions }) {
  return (
    <div className='gameInfo'>
      <h2>{title}</h2>
      <h4>Ingredients/Materials:</h4>
      <ul>{ingredients.map((item, i) => <li key={i}>{item}</li>)}</ul>
      <h4>Instructions:</h4>
      <ol>{instructions.map((step, i) => <li key={i}>{step}</li>)}</ol>
    </div>
  );
}

// --- MAIN APP ---

function App() {
  const [gameData, setGameData] = useState(getGameData({ gameIndex: 0 }));
  const [greeting, setGreeting] = useState("Loading...");
  const [formData, setFormData] = useState({ title: '', genre: '', minPlayers: 1, maxPlayers: 1 });

  // Fetch Greeting
  useEffect(() => {
    axios.get('http://localhost:5000/api/games')
      .then(res => {
        console.log(res.body)



      })
      .catch((err) => {
        console.log(err)
      });
  }, []);

  const handleAddGame = async (e) => {
    // Note: I added 'e' and handled the click properly
    try {
      const response = await axios.post('http://localhost:5000/api/games', formData);
      console.log("Success!", response.data);
      alert("Game added successfully!");
      setFormData({ title: '', genre: '', minPlayers: 1, maxPlayers: 1 }); // Reset
    } catch (error) {
      console.error("Error sending data:", error.response.data);
    }
  };

  return (
    <div className="App">
      <Title />
      <div className='main'>
        <GameBox setGameData={setGameData} />
        <GameInfo {...gameData} />
      </div>
      
      <hr />
      
      <SubmitGame 
        formData={formData} 
        setFormData={setFormData} 
        onSubmit={handleAddGame} 
      />

      <footer style={{ textAlign: 'center', marginTop: '50px' }}>
        <p>Backend Status: <strong>{greeting}</strong></p>
      </footer>
    </div>
  );
}

// --- HELPERS ---

function getGameData({ gameIndex }) {
  const data = [
    { title: 'Chess', ingredients: ['Board', 'Pieces'], instructions: ['Set up board', 'Move pawns'] },
    { title: 'Catan', ingredients: ['Hexes', 'Dice', 'Cards'], instructions: ['Place settlements', 'Trade sheep'] },
  ];
  return data[gameIndex] || { title: 'Unknown', ingredients: [], instructions: [] };
}

export default App;