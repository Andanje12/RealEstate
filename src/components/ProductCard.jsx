function ProductCard({ house, featured = false }) {
  return (
    <article className={featured ? "product-card featured-card" : "product-card"}>
      <div className="product-image-wrap">
        <img className="product-image" src={house.image} alt={house.name} />
      </div>
      <div className="product-content">
        <div className="product-title-row">
          <div>
            <h2>{house.name}</h2>
            <p className="muted location">
              <span className="material-symbols-outlined">location_on</span>
              {house.location}
            </p>
          </div>
          <p className="price">
            {house.price}
            <span>/night</span>
          </p>
        </div>
        <div className="tags">
          <span>{house.beds}</span>
          <span>{house.baths}</span>
          <span>{house.feature}</span>
        </div>
        <a className="button small" href={`#/products/${house.slug}`}>
          View Details
        </a>
      </div>
    </article>
  );
}

export default ProductCard;
