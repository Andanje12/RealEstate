import ProductCard from "../components/ProductCard.jsx";

function Home({ filters, houses, onSearch }) {
  const featured = houses.slice(0, 3);
  const heroHouse = houses[4] || houses[0];

  const handleChange = (event) => {
    const { name, value } = event.target;
    onSearch((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.hash = "#/products";
  };

  return (
    <main>
      <section className="hero">
        <div className="hero-bg">
          {heroHouse && <img src={heroHouse.image} alt="Featured coastal home" />}
        </div>
        <div className="hero-content">
          <p className="eyebrow">Modern Coastal Living</p>
          <h1>Find your next home by the sea.</h1>
          <p>
            Curated retreats for comfortable stays across Kenya's most loved coastal places.
          </p>
          <form className="search-panel" onSubmit={handleSubmit}>
            <div>
              <span className="material-symbols-outlined">location_on</span>
              <label>
                Location
                <input
                  name="location"
                  onChange={handleChange}
                  placeholder="Where are you going?"
                  value={filters.location}
                />
              </label>
            </div>
            <div>
              <span className="material-symbols-outlined">bed</span>
              <label>
                Bedrooms
                <select name="bedrooms" onChange={handleChange} value={filters.bedrooms}>
                  <option value="">Any bedrooms</option>
                  <option value="1">1 bedroom</option>
                  <option value="2">2 bedrooms</option>
                  <option value="3">3 bedrooms</option>
                  <option value="4">4 bedrooms</option>
                  <option value="5">5 bedrooms</option>
                  <option value="6">6 bedrooms</option>
                </select>
              </label>
            </div>
            <button className="button" type="submit">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Curated Collection</p>
            <h2>Featured Homes</h2>
          </div>
          <a className="text-link" href="#/products">
            View all listings
            <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
        <div className="product-grid">
          {featured.map((house) => (
            <ProductCard house={house} key={house.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
