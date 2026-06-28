import { useState } from "react";

const Button = () => {
  const [num, setNumber] = useState(0);

  const [input, setInput] = useState(1);
  const [res, setRes] = useState("");

  const add = () => {
    setNumber((x) => x + 5);
    setInput((x) => x + 5);
  };

  const minus = () => {
    setNumber((x) => x - 5);
  };
  const handleInput = (e) => {
    console.log(e.target.value);
    setInput(Number(e.target.value));
  };

  const evenOrOdd = () => {
    if (input % 2 === 0) {
      setRes("even");
    } else {
      setRes("odd");
    }
  };
  return (
    <div>
      <button className="btn" onClick={add}>
        Add5
      </button>
      <button className="btn" onClick={minus}>
        Minus5
      </button>
      {/* <h1>{num}</h1> */}
      {/* <input value={input} type="number" onChange={handleInput} /> */}
      <input type="number" value={input} onChange={handleInput}></input>

      <button className="btn3" onClick={evenOrOdd}>
        check
      </button>
      <h1>{res}</h1>
    </div>
  );
};

export default Button;
