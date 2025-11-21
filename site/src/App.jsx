import "./App.css";
import { Route, Routes } from "react-router-dom";

import Hero from "./components/Hero";
import Nav from "./components/Nav";
function App() {
  return (
    <div className="app">
      <Nav />
      <Routes>
        <Route path="/" element={<Hero />}></Route>
      </Routes>
    </div>
  );
}

export default App;
