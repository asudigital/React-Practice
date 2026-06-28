import { useEffect, useState } from "react";
import "./App.css";
//Asuuuuu
//useState - Whenever the component needs to be rerendered , on change of a value, we use useState
function App() {
  const [var1, setVar1] = useState([]);
  useEffect(() => {
    const fetchApi = async () => {
      console.log("clicked");
      const url = await fetch("https://jsonplaceholder.typicode.com/todos");
      const data = await url.json();
      console.log(data, "data");
      setVar1(data);
    };
    fetchApi();
  }, []);

  // const fetchApi = async () => {
  //   console.log("clicked");
  //   const url = await fetch("https://jsonplaceholder.typicode.com/todos");
  //   const data = await url.json();
  //   console.log(data, "data");
  //   setVar1(data);
  // };

  // const test = () => {
  //   alert("Hi");
  // };
  return (
    <>
      <div>Hi</div>
      <div>H2</div>
      {/* <button onClick={fetchApi}>button</button> */}
      {var1.length > 0 ? (
        var1.map((x) => <p key="x.id">{x.title}</p>)
      ) : (
        <p>noData</p>
      )}
    </>
  );
}

export default App;
