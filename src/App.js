import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";

function MoviesList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function getData() {
      const response = await fetch("/api/movies");
      const payload = await response.json();
      setMovies(payload);
    }
    getData();
  }, []);

  return (
    <div>
      <h2>Nice Movies:</h2>
      <div className="movies-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>
            <h3>
              <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
            </h3>
            <p>{movie.tagline}</p>
            <p>Rating: {movie.vote_average}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MovieDetail(props) {
  const { id } = props.match.params;
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      const response = await fetch(`/api/movies/${id}`);
      const payload = await response.json();
      setMovie(payload);
    }
    getMovie();
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{movie.title}</h2>
      <p><strong>Tagline:</strong> {movie.tagline}</p>
      <p>
        <strong>Release Date:</strong>{" "}
        {new Date(movie.release_date).toLocaleDateString()}
      </p>
      <p><strong>Runtime:</strong> {movie.runtime} minutes</p>
      <p><strong>Rating:</strong> {movie.vote_average}/10</p>
      <p><strong>Overview:</strong> {movie.overview}</p>

      <Link to="/">Back to Movies</Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={MoviesList} />
        <Route path="/movie/:id" component={MovieDetail} />
      </Switch>
    </Router>
  );
}

export default App;