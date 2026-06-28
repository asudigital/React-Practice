import { useState } from "react";
import { useEffect } from "react";

const Effect = () => {
  const [res, setResult] = useState([]);

  const [num, setNumber] = useState(0);
  const [num1, setNum1] = useState(0);

  //   useEffect(() => {
  //     const fetchData = async () => {
  //       const data = await fetch("https://jsonplaceholder.typicode.com/todos/");
  //       const result = await data.json();
  //       console.log(result);
  //       setResult(result);
  //     };
  //     fetchData();
  //   }, []);

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetch("https://jsonplaceholder.typicode.com/todos/");
      const result = await data.json();
      console.log(result);
      console.log(num);
      setResult(result);
    };
    fetchData();
  }, [num]);

  return (
    <div>
      {res.length > 0 &&
        res.map((ele) => {
          return <p>{ele.title}</p>;
        })}

      <button onClick={() => setNum1((x) => x + 1)}>fuck</button>
    </div>
  );
};

export default Effect;
