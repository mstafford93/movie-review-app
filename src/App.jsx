
import { useEffect, useState } from 'react'
import './App.css'
import Footer from './assets/components/Footer/Footer'
import Header from './assets/components/Header/Header'
import MovieCard from './assets/components/MovieCard/MovieCard'
import MovieList from './assets/components/MovieList/MovieList'

function App() {

  const [movies, setMovies] = useState([])
  const [moviesFiltered, setMoviesFiltered] = useState([])
  const [starRating,setStarRating] = useState(0)
  console.log(movies)

  const API_CODE = API_KEY;

  const fetchMovies = async() => {
    const response  = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`);
    const data = await response.json();
    setMovies(data.results);
    setMoviesFiltered(data.results);
  };

  useEffect(()=> {
    fetchMovies();
  }, [])

  const handleFilter = (rating) => {
    if(rating === starRating){ //resets filter
      setStarRating(0);
      setMovies(moviesFiltered);
    } else {
      setStarRating(rating)
      const filtered = moviesFiltered.filter((movie)=> movie.vote_average >= rating)
      setMovies(filtered)
    }
  }

  return (
    <>
      <Header />
      <MovieList handleFilter={handleFilter} starRating={starRating}/>
      <div className='movie-card-list'>
      {movies.length > 0 ? (movies.map(movie => (<MovieCard key={movie.id} movie={movie} />))) : (<p className='center movie-header'>No Movies Found With Selected Rating</p>)}
      </div>
      <Footer />
    </>
  )
}

export default App
