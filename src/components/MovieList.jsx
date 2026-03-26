import React from 'react'
import MovieCard from './MovieCard';


const MovieList = ({movies, filterTitle, filterRate}) => {
    
  return (
    <div className="container d-flex flex-wrap justify-content-center align-items-center gap-5 my-3">
      {filterRate ?
         movies
            .filter((movie) =>
              movie.rate === filterRate
              &&
              movie.title.toLowerCase().includes(filterTitle.toLowerCase().trim())
            )
            .map((movie) => <MovieCard movie={movie} key={movie.id} />)
        : 
         movies
            .filter((movie) => movie.title.toLowerCase().includes(filterTitle.toLowerCase().trim()))
            .map((movie) => <MovieCard movie={movie} key={movie.id} />)
         }
    </div>
  );
}

export default MovieList