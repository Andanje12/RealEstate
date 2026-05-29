import ProductCard from "../components/ProductCard.jsx";

const getBedroomCount = (house) => Number.parseInt(house.beds, 10);

function Products({ filters, houses, onSearch }) {
  const filteredHouses = houses.filter((house) => {
    const locationMatch = house.location
      .toLowerCase()
      .includes(filters.location.trim().toLowerCase());
    const bedroomMatch = filters.bedrooms
      ? getBedroomCount(house) === Number(filters.bedrooms)
      : true;

    return locationMatch && bedroomMatch;
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    onSearch((current) => ({ ...current, [name]: value }));
  };

  const clearFilters = () => {
    onSearch({ location: "", bedrooms: "" });
  };

  return (
    <main className="page">
      <section className="section page-intro">
        <p className="eyebrow">Products</p>
        <h1>Available Houses</h1>
        <p className="muted">
          Browse all houses currently available. Each product is separated into its own
          detail page.
        </p>
        <div className="filter-panel">
          <label>
            Location
            <input
              name="location"
              onChange={handleChange}
              placeholder="Search by location"
              value={filters.location}
            />
          </label>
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
          <button className="outline-button" onClick={clearFilters} type="button">
            Clear
          </button>
        </div>
      </section>
      <section className="section compact-top">
        {filteredHouses.length > 0 ? (
          <div className="product-grid">
            {filteredHouses.map((house, index) => (
              <ProductCard
                house={house}
                featured={index === filteredHouses.length - 1}
                key={house.slug}
              />
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <p className="eyebrow">No Results</p>
            <h2>No houses match that search.</h2>
            <p className="muted">Try another location or bedroom number.</p>
            <button className="button" onClick={clearFilters} type="button">
              Show All Houses
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Products;
