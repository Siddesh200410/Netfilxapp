function Banner() {
  return (
    <section className="banner">
      <div className="banner-overlay" />
      <div className="banner-content">
        <h1 className="banner-title">Unlimited movies, TV shows and more.</h1>
        <p className="banner-subtitle">Watch anywhere. Cancel anytime.</p>
        <div className="banner-actions">
          <button type="button" className="primary-button">
            Get Started
          </button>
          <button type="button" className="secondary-button">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}

export default Banner

