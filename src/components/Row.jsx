import { useEffect, useState } from 'react'
import MovieCard from './MovieCard.jsx'

const API_KEY = 'e1ed96d0'
const OMDb_BASE = 'https://www.omdbapi.com'

/**
 * Fetch from OMDb; use CORS proxy if direct request fails (e.g. in browser).
 */
async function fetchOMDb(url) {
  try {
    const res = await fetch(url)
    if (res.ok) return await res.json()
    throw new Error(res.statusText)
  } catch (err) {
    const proxies = [
      `https://corsproxy.io/?${encodeURIComponent(url)}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
    ]
    for (const proxyUrl of proxies) {
      try {
        const res = await fetch(proxyUrl)
        if (res.ok) return await res.json()
      } catch (e) {
        continue
      }
    }
    throw new Error('API request failed')
  }
}

function Row({ title, query }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchMovies() {
      setLoading(true)
      setError(null)
      const url = `${OMDb_BASE}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`

      try {
        const data = await fetchOMDb(url)

        if (cancelled) return

        if (data.Response === 'True') {
          setMovies(data.Search || [])
        } else {
          setMovies([])
          if (data.Error) {
            setError(data.Error)
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError('Failed to load movies. Check your connection.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchMovies()

    return () => {
      cancelled = true
    }
  }, [query])

  return (
    <section className="row">
      <h2 className="row-title">{title}</h2>
      {loading && <div className="row-status">Loading...</div>}
      {!loading && error && <div className="row-status error">{error}</div>}
      {!loading && !error && movies.length === 0 && (
        <div className="row-status">No movies found.</div>
      )}
      {!loading && !error && movies.length > 0 && (
        <div className="row-scroll">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Row
