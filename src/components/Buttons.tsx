interface Props {
  resetGame: () => void;
}

const Button = ({resetGame}: Props) => {
  return (
    <button onClick={resetGame}>
      Reset
    </button>
  );
};

export default Button;