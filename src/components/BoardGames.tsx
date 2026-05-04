import Cell from './Cell';
import type {ItemsProps} from "../types";

interface Props {
  items: ItemsProps[];
  clickCell: (id: string) => void;
}

const BoardGames = ({items, clickCell}: Props) => {
  return (
    <div className="Container">
      {items.map(item => (
        <Cell
          key={item.id}
          clicked={item.clicked}
          hasItem={item.hasItem}
          onClick={() => clickCell(item.id)}
        />
      ))}
    </div>
  );
};

export default BoardGames;