import React from 'react'
import AddMovie from '../components/AddMovie';
import FilterMovies from '../components/FilterMovies';
import MovieList from '../components/MovieList';

const Home = ({
  add,
  filterTitle,
  setFilterTitle,
  filterRate,
  setFilterRate,
  resetFilter,
  movies,
}) => {
  return (
    <div>
      <AddMovie add={add} />
      <FilterMovies
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
        resetFilter={resetFilter}
      />
      <MovieList
        filterTitle={filterTitle}
        filterRate={filterRate}
        movies={movies}
      />
    </div>
  );
};

export default Home