import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Row from "./components/Row";

function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  const trending = movies.filter(m => m.category === "Trending");
  const action = movies.filter(m => m.category === "Action");
  const originals = movies.filter(m => m.category === "Originals");

  return (
    <>
      <Navbar />
      <Banner />

      <Row title="Trending Now" movies={trending} />
      <Row title="Action Movies" movies={action} />
      <Row title="Netflix Originals" movies={originals} />
    </>
  );
}

export default Movies;