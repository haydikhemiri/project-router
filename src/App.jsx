import React, { useState } from "react";
import { moviesData } from "./Data";
import NavBar from "./components/NavBar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Description from "./pages/Description";
import ErrorPage from "./pages/ErrorPage";
import Trailer from "./pages/Trailer";

const App = () => {
  const [movies, setMovies] = useState(moviesData);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  // add movie function
  const add = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };

  // reset filter function
  const resetFilter = () => {
    setFilterTitle("");
    setFilterRate(0);
  };
  return (
    <div>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
            add={add}
              filterTitle={filterTitle}
              setFilterTitle={setFilterTitle}
              filterRate={filterRate}
              setFilterRate={setFilterRate}
              resetFilter={resetFilter}
              movies={movies}
            />
          }
        />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/*" element={<ErrorPage />} />
        <Route path="/trailer/:id" element={<Trailer/>} />
        <Route path="/description/:id" element={<Description />} />
      </Routes>
    </div>
  );
};

export default App;
