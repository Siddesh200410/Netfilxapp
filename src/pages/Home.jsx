import Navbar from '../components/Navbar.jsx'
import Banner from '../components/Banner.jsx'
import Row from '../components/Row.jsx'

function Home({ user, onLogout }) {
  return (
    <div className="home-page">
      <Navbar user={user} onLogout={onLogout} />
      <main className="home-main">
        <Banner />
        <section className="rows-section">
          <Row title="Avengers" query="avengers" />
          <Row title="Batman" query="batman" />
          <Row title="Star Movies" query="star" />
          <Row title="Comedies" query="comedy" />
        </section>
      </main>
    </div>
  )
}

export default Home

