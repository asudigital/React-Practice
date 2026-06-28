import { useState, useEffect } from "react";
import "./App.css";
import Button from "./Button";
import Effect from "./Effect";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App() {
  const [var1, setVar1] = useState([]);
  const [limit, setLimit] = useState(5);

  // This runs again whenever "limit" changes
  useEffect(() => {
    const fetchApi = async () => {
      console.log("fetching with limit:", limit);
      const url = await fetch(
        `https://jsonplaceholder.typicode.com/todos?_limit=${limit}`,
      );
      const data = await url.json();
      console.log(data, "data");
      setVar1(data);
    };

    fetchApi();
  }, [limit]); // ← re-runs whenever limit changes

  return (
    <>
      {/* <Button /> */}

      {/* <Effect /> */}

      <BrowserRouter>
        <nav>
          {/* link is used to where to go */}
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>
        <Routes>
          {/* Route is used to where to show */}
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
