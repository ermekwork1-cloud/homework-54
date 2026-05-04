import './App.css'
import type {ItemsProps} from "./types";
import {useState} from "react";
import BoardGames from "./components/BoardGames.tsx";
import Counter from "./components/Counter.tsx";
import Button from "./components/Buttons.tsx";

const createCells = () => {
  const cellArray:ItemsProps[] = [];
  for (let i = 0; i < 36; i++) {
    cellArray.push({
      hasItem: false,
      clicked: false,
      id: crypto.randomUUID(),
    });
  }
  const randomNumber:number = Math.floor(Math.random() * 36);
  cellArray[randomNumber].hasItem = true;
  return cellArray;
}
const App = () => {

  const [items, setItems] = useState<ItemsProps[]>(createCells());
  const [tries, setTries] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const clickCell = (id: string) => {
    const copyItems = [...items];
    const index = copyItems.findIndex((item) => item.id === id);

    if (!copyItems[index].clicked && !gameOver) {
      copyItems[index].clicked = true;

      setItems(copyItems);

      let copyTries = tries;
      copyTries++;
      setTries(copyTries);
    }

    if (copyItems[index].hasItem) {
      setGameOver(true);
    }


  }

  const resetGame = () => {
    setItems(createCells());
    setTries(0);
    setGameOver(false);
  };

  return (
    <div className="App">
      <Counter tries={tries}/>
      {gameOver && (<p>Символ найден</p>)}
      <BoardGames
        items={items}
        clickCell={clickCell}
      />

      <Button resetGame={resetGame}/>
    </div>
  )
};

export default App
