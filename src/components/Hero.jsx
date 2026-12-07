function Hero() {
  return (
    <>
      <section id="top" className="hero">
        <div className="hero-content">
          <span className="hero-tag">Costa Brava · Catalonia</span>
          <h1>Welcome to Palamós</h1>
          <p>
            A Mediterranean fishing town known for its crystal-clear coves,
            coastal trails, maritime heritage, and world-famous red prawns.
          </p>
          <a href="#activities" className="btn btn-primary">
            Explore Activities
          </a>
        </div>
      </section>

      <section id="about" className="section overview-section">
        <h2>Why Visit Palamós?</h2>
        <p className="section-subtitle">
          Located in the heart of the Baix Empordà region, Palamós blends centuries
          of seafaring tradition with untouched natural landscapes.
        </p>

        <div className="highlights-grid">
          <div className="highlight-box">
            <h3>Unspoiled Coves</h3>
            <p>
              From the wide sandy bay of Platja Gran to hidden rocky coves like
              Cala S&apos;Alguer and Cala Estreta.
            </p>
          </div>

          <div className="highlight-box">
            <h3>Maritime Heritage</h3>
            <p>
              Home to one of the most active fishing ports on the Catalan coast
              and the unique Museu de la Pesca.
            </p>
          </div>

          <div className="highlight-box">
            <h3>Local Gastronomy</h3>
            <p>
              Renowned for the prized Gamba de Palamós, fresh fish auctions, and
              traditional Mediterranean cuisine.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;