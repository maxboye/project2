import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// import { set } from 'mongoose'

function SubmitGame(inputName, setName, onClickSubmit) {
  return(
  <>
   
     <input type='text' defaultValue={inputName} onChange={(e) => setName(e.target.value)}/>
     <button onClick={onClickSubmit}>Add Game</button>

    
    
  </>

  )
}
function Title(){


  return(<>
    <div className='title'>
      <h2>Board Game Intellectual</h2>
    </div>
  </>)
}

function GameBox({setGameData, titles}){

  
  const [games, setGames] = useState([
    {image: getGameData({gameIndex: 0}).image, title: getGameData({gameIndex: 0}).title, isFavorited: false, gameIndex: 0},
    {image: getGameData({gameIndex: 1}).image, title: getGameData({gameIndex: 1}).title, isFavorited: false, gameIndex: 1},
    {image: getGameData({gameIndex: 2}).image, title: getGameData({gameIndex: 2}).title, isFavorited: false, gameIndex: 2},
    {image: getGameData({gameIndex: 3}).image, title: getGameData({gameIndex: 3}).title, isFavorited: false, gameIndex: 3},
    {image: getGameData({gameIndex: 4}).image, title: getGameData({gameIndex: 4}).title, isFavorited: false, gameIndex: 4},
    {image: getGameData({gameIndex: 5}).image, title: getGameData({gameIndex: 5}).title, isFavorited: false, gameIndex: 5},
    {image: getGameData({gameIndex: 6}).image, title: getGameData({gameIndex: 6}).title, isFavorited: false, gameIndex: 6}
  ])
  const [favorites, setFavorites] = useState([]);
  const [notFavorites, setNotFavorites] = useState(games);

  function handleFavoritedChange(e, index){
        e.stopPropagation()
        const nextGames = games.slice()
        for (let i=0; i < nextGames.length; i++) {
          if (i === index) {
            nextGames[i].isFavorited = !nextGames[i].isFavorited;
          }

        }
        setGames(nextGames)
        setFavorites(nextGames.filter(game => game.isFavorited))
        setNotFavorites(nextGames.filter(game => !game.isFavorited))
        
  }
  


  const favoriteComps = favorites.map((game, index) => 
          <GameBoxImage
          isFavorited={game.isFavorited}
          index = {game.gameIndex}
          key={index}
          title={game.title}
          handleFavoriteClick={handleFavoritedChange}
          onClick={() => setGameData(getGameData({gameIndex: game.gameIndex}))}
        />)
  const notFavoriteComps = notFavorites.map((game, index) => 
          <GameBoxImage
          isFavorited={game.isFavorited}
          index = {game.gameIndex}
          key={index}
          title={game.title}
          handleFavoriteClick={handleFavoritedChange}
          onClick={() => setGameData(getGameData({gameIndex: game.gameIndex}))}
        />)

  return(<>
    <div className='gameBox'>
      <h2>Favorites</h2>
      {favoriteComps}
      <h2>Other Games</h2>
      {notFavoriteComps}
    </div>
  </>)
}

function GameBoxImage({index, title, onClick, isFavorited, handleFavoriteClick}) {
  
 
  const style = {
    backgroundSize: 'cover',}

  return (<>
    <div className='gameBoxImage' onClick={onClick} style={style}>
      <div className='gameBoxImageText'>
        <p>{title}</p>
      </div>
      
      <button className={isFavorited ? 'favoriteButtonOn' : 'favoriteButtonOff'} onClick={(e) => handleFavoriteClick(e, index) }>
      
      </button>
    </div>
  
  </>)


}

function GameInfo({title, ingredients, instructions}) {
  const mappedSteps = instructions.map((step, index) => <li key={index}>{step}</li>);
  const mappedIngredients = ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>);
  return (<>
    <div className='gameInfo'>
      <h2>{title}</h2>
      <ul>{mappedIngredients}</ul>
      <ol>{mappedSteps}</ol>
    </div>
  
  
  </>)

}





function App() {
  // PUT YOUR MAIN DATA HERE
  const [gameData, setGameData] = useState(getGameData({gameIndex: 0}))
  const [inputName, setInputName] = useState("Name")

  function onClickSubmit(){
    console.log(inputName)

  }
  return (
    <>
      <SubmitGame inputName={inputName} setName={(val) => setInputName(val)} onClickSubmit={() => onClickSubmit()}/>
      {/* <Title /
      <div className='main'> 
        <GameBox setGameData={setGameData} />
        <GameInfo {...gameData} />
        
      </div> */}
      
    </>
  )
}

function getGameData({gameIndex}) {
  const title = {0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6:'6'}[gameIndex]
  const ingredients = [["ingredient1"], 
  ["ingredient2"], ["ingredient3"], ["ingredient4"], ["ingredient5"], ["ingredient6"], ["ingredient7"]][gameIndex]
  const instructions = [["game1"], 
  ["game2"], ["game3"], ["game4"], ["game5"], ["game6"], ["game7"]][gameIndex]
  
  
    return { title, ingredients, instructions};
  
}



export default App