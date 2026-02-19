function MovieCard({ movie }) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'
  const imdbUrl = `https://www.imdb.com/title/${movie.imdbID}/`

  const handlePlay = () => {
    window.open(imdbUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="movie-card" onClick={handlePlay} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handlePlay()}>
      <div className="movie-card-poster-wrap">
        {hasPoster ? (
          <img
            className="movie-poster"
            src={movie.Poster}
            alt={movie.Title}
            loading="lazy"
          />
        ) : (
          <div className="movie-poster movie-poster-fallback">
            <span>{movie.Title}</span>
          </div>
        )}
        <div className="movie-card-play-overlay" aria-hidden="true">
          <span className="movie-card-play-icon">▶</span>
          <span className="movie-card-play-text">Play</span>
        </div>
      </div>
      <div className="movie-title" title={movie.Title}>
        {movie.Title}
      </div>
    </div>
  )
}

export default MovieCard
