import './App.css'
import { useState } from "react";

interface Props {
  hasItem: boolean
  clicked: boolean
}

const App = () => {
  const cells:Props[] = []
  const createCell = () => {
    for (let i = 0; i < 36; i++) {
        cells.push({
            hasItem: false,
            clicked: false
          })
    }
    const randomNumber:number = Math.floor(Math.random() * 36);
    cells[randomNumber].hasItem = true;
    return cells;
  }

  const [item, setItem] = useState(createCell())

  console.log(item)

  console.log()
  return (
    <div>Hello ⌛</div>
  )
};

export default App
