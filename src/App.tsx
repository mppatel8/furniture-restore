import './App.css'

function App() {
  const projects = [
    {
      id: 1,
      title: "Mid-Century Oak Credenza",
      category: "Restored",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Restored from water-damaged oak with a fresh walnut finish and brass hardware."
    },
    {
      id: 2,
      title: "Velvet Lounge Chair",
      category: "Reupholstered",
      image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Classical silhouette modernized with emerald green velvet and matte black legs."
    },
    {
      id: 3,
      title: "Industrial Coffee Table",
      category: "Upcycled",
      image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      description: "Crafted from reclaimed factory pallets and structural steel."
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">Revive Furniture</div>
        <div className="nav-links">
          <a href="#portfolio">Portfolio</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Get a Quote</a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <header className="hero">
          <h1>Modernizing the Past</h1>
          <p>Hand-crafted furniture restoration and upcycling. We give old pieces a new soul for your modern home.</p>
          <a href="#contact" className="btn-primary">Start a Project</a>
        </header>

        {/* Portfolio Section */}
        <section id="portfolio">
          <h2>Latest Transformations</h2>
          <div className="gallery-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card">
                <div className="image-container">
                  <img src={project.image} alt={project.title} />
                </div>
                <div className="project-info">
                  <span className="badge">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="about-flex">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Workshop" />
          </div>
          <div className="about-text">
            <h2>Our Process</h2>
            <p>Every piece of furniture has a story. We specialize in finding quality vintage pieces that have been forgotten and bringing them into the 21st century.</p>
            <p>From stripping old varnish to modern reupholstery and custom painting, we ensure every detail is handled with artisan care.</p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <div className="contact-container">
            <h2>Contact Us</h2>
            <p>Have an old piece you want to revive? Or looking for something specific? Send us a message.</p>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Describe your project..." rows={5} required></textarea>
              <button type="submit" className="btn-primary">Send Inquiry</button>
            </form>
          </div>
        </section>
      </main>

      <footer style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
        <p>&copy; 2026 Revive Furniture Restoration. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
