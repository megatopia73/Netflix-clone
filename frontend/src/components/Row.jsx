function Row({ title, movies }) {
    return (
      <div className="row">
        <h3>{title}</h3>
        <div className="row-posters">
          {movies.map(movie => (
            <img key={movie.id} src={movie.poster} alt={movie.title} />
          ))}
        </div>
      </div>
    );
  }
  
  export default Row;