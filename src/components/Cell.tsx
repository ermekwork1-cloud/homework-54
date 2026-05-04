interface Props {
  clicked: boolean;
  hasItem: boolean;
  onClick: () => void;
}

const Cell = ({clicked, hasItem, onClick}: Props) => {

  const cellClasses = ['Cell'];

  if (clicked) {
    cellClasses.push('open');
  } else {
    cellClasses.push('close');
  }

  return (
    <div
      className={cellClasses.join(' ')}
      onClick={onClick}
    >
      {clicked && hasItem ? '✅' : ''}
    </div>
  );
};

export default Cell;