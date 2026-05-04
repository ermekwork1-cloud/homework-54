interface Props {
  tries: number;
}

const Counter = ({tries}: Props) => {
  return (
    <h2>Tries: {tries}</h2>
  );
};

export default Counter;