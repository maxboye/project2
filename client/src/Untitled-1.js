// import {useEffect, useState} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import axios from 'axios'


// function SubmitGame({inputName, setName, onClickSubmit}) {
//   return(
//   <>
//      <label>
//       Game Name:
//       <input type='text' defaultValue={inputName} onChange={(e) => setName(e.target.value)}/>
//      </label>
     
//      <p>
//       Genre:
//        <label>
//           <input type="radio" name="genre" value="strategy" />
//           Strategy
//         </label>
//         <label>
//           <input type="radio" name="genre" value="party" />
//           Party
//         </label>
//         <label>
//           <input type="radio" name="genre" value="skill" />
//           Skill
//         </label>
//         <label>
//           <input type="radio" name="genre" value="war" />
//           War
//         </label>
//       </p>
//       <label>
//         Minimum Players:
//         <input type="number" name='minPlayers' min={1}/>
//       </label>
//       <label>
//         Maximum Players:
//         <input type="number" name='maxPlayers' min={1}/>
//       </label>
//      <button onClick={onClickSubmit}>Add Game</button>
    
    
    
//   </>

//   )
// }
// function Title(){


//   return(<>
//     <div className='title'>
//       <h2>Board Game Intellectual</h2>
//     </div>
//   </>)
// }

// function GameBox({setGameData, titles}){

  
//   const [games, setGames] = useState([
//     {title: getGameData({gameIndex: 0}).title, isFavorited: false, gameIndex: 0},
//     {title: getGameData({gameIndex: 1}).title, isFavorited: false, gameIndex: 1},
//     {title: getGameData({gameIndex: 2}).title, isFavorited: false, gameIndex: 2},
//     {title: getGameData({gameIndex: 3}).title, isFavorited: false, gameIndex: 3},
//     {title: getGameData({gameIndex: 4}).title, isFavorited: false, gameIndex: 4},
//     {title: getGameData({gameIndex: 5}).title, isFavorited: false, gameIndex: 5},
//     {title: getGameData({gameIndex: 6}).title, isFavorited: false, gameIndex: 6}
//   ])
//   const [favorites, setFavorites] = useState([]);
//   const [notFavorites, setNotFavorites] = useState(games);

//   function handleFavoritedChange(e, index){
//         e.stopPropagation()
//         const nextGames = games.slice()
//         for (let i=0; i < nextGames.length; i++) {
//           if (i === index) {
//             nextGames[i].isFavorited = !nextGames[i].isFavorited;
//           }

//         }
//         setGames(nextGames)
//         setFavorites(nextGames.filter(game => game.isFavorited))
//         setNotFavorites(nextGames.filter(game => !game.isFavorited))
        
//   }
  


//   const favoriteComps = favorites.map((game, index) => 
//           <GameBoxImage
//           isFavorited={game.isFavorited}
//           index = {game.gameIndex}
//           key={index}
//           title={game.title}
//           handleFavoriteClick={handleFavoritedChange}
//           onClick={() => setGameData(getGameData({gameIndex: game.gameIndex}))}
//         />)
//   const notFavoriteComps = notFavorites.map((game, index) => 
//           <GameBoxImage
//           isFavorited={game.isFavorited}
//           index = {game.gameIndex}
//           key={index}
//           title={game.title}
//           handleFavoriteClick={handleFavoritedChange}
//           onClick={() => setGameData(getGameData({gameIndex: game.gameIndex}))}
//         />)

//   return(<>
//     <div className='gameBox'>
//       <h2>Favorites</h2>
//       {favoriteComps}
//       <h2>Other Games</h2>
//       {notFavoriteComps}
//     </div>
//   </>)
// }

// function GameBoxImage({index, title, onClick, isFavorited, handleFavoriteClick}) {
  
 
//   const style = {
//     backgroundSize: 'cover',}

//   return (<>
//     <div className='gameBoxImage' onClick={onClick} style={style}>
//       <div className='gameBoxImageText'>
//         <p>{title}</p>
//       </div>
      
//       <button className={isFavorited ? 'favoriteButtonOn' : 'favoriteButtonOff'} onClick={(e) => handleFavoriteClick(e, index) }>
      
//       </button>
//     </div>
  
//   </>)


// }

// function GameInfo({title, ingredients, instructions}) {
//   const mappedSteps = instructions.map((step, index) => <li key={index}>{step}</li>);
//   const mappedIngredients = ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>);
//   return (<>
//     <div className='gameInfo'>
//       <h2>{title}</h2>
//       <ul>{mappedIngredients}</ul>
//       <ol>{mappedSteps}</ol>
//     </div>
  
  
//   </>)

// }





// function App() {
//   // PUT YOUR MAIN DATA HERE
//   const [gameData, setGameData] = useState(getGameData({gameIndex: 0}))
//   const [inputName, setInputName] = useState("Name")
//   const [greeting, setGreeting] = useState("Loading...")
//   useEffect(() => {
//     axios.get('http://localhost:5000/api/hello')
//       .then(res => setGreeting(res.data.message))
//       .catch(err => {
//         console.error("Error fetching data:", err);
//         setGreeting("Server is not responding 😢");
//       })
//   }, [])

//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     const fetchTasks = async () => {
//       // Axios handles the promise and the JSON conversion automatically
//       const response = await axios.get('http://localhost:5000/api/tasks');
//       setTasks(response.data); 
//     };
//     fetchTasks();
//     console.log(tasks);
//   }, []);



//   const onClickSubmit = async () => {
//     e.preventDefault();
//     // This is how you send the variable to the backend
//     try {
//       const response = await fetch('http://localhost:5000/api/games', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(FormData), // Send the variable as JSON
//       });

//       if (response.ok) {
//         const data = await response.json();
//         console.log("Success! Game saved:", data);
//         setInputName(""); // Clear the input
//       }
//     } catch (error) {
//       console.error("Error sending data:", error);
//     }
//   };
  
//   return (
//     <>
      
//       <Title />
//       <div className='main'> 
//         <GameBox setGameData={setGameData} />
//         <GameInfo {...gameData} />
        
//       </div>
//       <SubmitGame inputName={inputName} setName={(val) => setInputName(val)} onClickSubmit={() => onClickSubmit()}/>
//       <div style={{ textAlign: 'center', marginTop: '50px' }}>
//        <h1>MERN Stack Test</h1>
//        <p>Message from Backend: <strong>{greeting}</strong></p>
//       </div>

//     </>
//   )
// }

// function getGameData({gameIndex}) {
//   const title = {0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6:'6'}[gameIndex]
//   const ingredients = [["ingredient1"], 
//   ["ingredient2"], ["ingredient3"], ["ingredient4"], ["ingredient5"], ["ingredient6"], ["ingredient7"]][gameIndex]
//   const instructions = [["game1"], 
//   ["game2"], ["game3"], ["game4"], ["game5"], ["game6"], ["game7"]][gameIndex]
  
  
//     return { title, ingredients, instructions};
  
// }




// export default App




