import { useState } from "react";

const adminPassword = "admin123";
const adminPasswordStorageKey = "shoreline-admin-password";
const adminUnlockedStorageKey = "shoreline-admin-unlocked";
const emptyProduct = {
  name: "",
  location: "",
  price: "",
  image: "",
  beds: "",
  baths: "",
  feature: "",
  description: ""
};

const makeSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function Admin({ bookings, onAddProduct, onRemoveProduct, onUpdateBookingStatus, products }) {
  const [password, setPassword] = useState(
    () => window.sessionStorage.getItem(adminPasswordStorageKey) || ""
  );
  const [isUnlocked, setIsUnlocked] = useState(
    () => window.sessionStorage.getItem(adminUnlockedStorageKey) === "true"
  );
  const [loginError, setLoginError] = useState("");
  const [form, setForm] = useState(emptyProduct);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({ ...current, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    if (!name) return;

    onAddProduct({
      ...form,
      slug: makeSlug(name),
      price: form.price.trim() || "KSh 0",
      beds: form.beds.trim() || "1 Bed",
      baths: form.baths.trim() || "1 Bath",
      feature: form.feature.trim() || "Available",
      description: form.description.trim() || "A newly added coastal property."
    });
    setForm(emptyProduct);
  };

  const handleLogin = (event) => {
    event.preventDefault();
    if (password === adminPassword) {
      window.sessionStorage.setItem(adminUnlockedStorageKey, "true");
      window.sessionStorage.setItem(adminPasswordStorageKey, password);
      setIsUnlocked(true);
      setLoginError("");
      return;
    }

    setLoginError("Incorrect admin password.");
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(adminUnlockedStorageKey);
    setIsUnlocked(false);
  };

  const totalReceived = bookings
    .filter((booking) => booking.paymentStatus === "Received")
    .reduce((sum, booking) => sum + Number(booking.amount || 0), 0);

  if (!isUnlocked) {
    return (
      <main className="page admin-page">
        <section className="section admin-login-wrap">
          <form className="admin-login" onSubmit={handleLogin}>
            <div>
              <p className="eyebrow">Admin Login</p>
              <h1>Enter admin password.</h1>
              <p className="muted">Only authorized users can manage products and bookings.</p>
            </div>
            <input
              autoComplete="current-password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Admin password"
              type="password"
              value={password}
            />
            <button className="button" type="submit">Unlock Admin</button>
            {loginError && <p className="error-message">{loginError}</p>}
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="page admin-page">
      <section className="section page-intro">
        <p className="eyebrow">Admin</p>
        <div className="admin-title-row">
          <h1>Manage houses, bookings, and payments.</h1>
          <button className="outline-button" onClick={handleLogout} type="button">Lock Admin</button>
        </div>
        <div className="admin-summary">
          <span>
            <strong>{products.length}</strong>
            Products
          </span>
          <span>
            <strong>{bookings.length}</strong>
            Bookings
          </span>
          <span>
            <strong>KSh {totalReceived.toLocaleString()}</strong>
            Payments received
          </span>
        </div>
      </section>

      <section className="section compact-top admin-grid">
        <form className="admin-panel" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">Add Product</p>
            <h2>New house</h2>
          </div>
          <input name="name" onChange={handleChange} placeholder="House name" value={form.name} />
          <input name="location" onChange={handleChange} placeholder="Location" value={form.location} />
          <input name="price" onChange={handleChange} placeholder="Price e.g. KSh 1,500" value={form.price} />
          <label className="file-field">
            <span>House image</span>
            <input accept="image/*" onChange={handleImageChange} type="file" />
          </label>
          {form.image && <img className="image-preview" src={form.image} alt="Selected house preview" />}
          <div className="field-row">
            <input name="beds" onChange={handleChange} placeholder="Beds" value={form.beds} />
            <input name="baths" onChange={handleChange} placeholder="Baths" value={form.baths} />
          </div>
          <input name="feature" onChange={handleChange} placeholder="Feature" value={form.feature} />
          <textarea
            name="description"
            onChange={handleChange}
            placeholder="Description"
            rows="4"
            value={form.description}
          />
          <button className="button" type="submit">Add Product</button>
        </form>

        <div className="admin-panel">
          <div>
            <p className="eyebrow">Products</p>
            <h2>Current listings</h2>
          </div>
          <div className="admin-list">
            {products.map((product) => (
              <article className="admin-item" key={product.slug}>
                <img src={product.image} alt={product.name} />
                <div>
                  <strong>{product.name}</strong>
                  <span>{product.location}</span>
                </div>
                <button type="button" onClick={() => onRemoveProduct(product.slug)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact-top">
        <div className="admin-panel">
          <div className="section-heading tight">
            <div>
              <p className="eyebrow">Bookings</p>
              <h2>Booked houses and payments</h2>
            </div>
          </div>
          <div className="booking-table">
            <div className="booking-row booking-head">
              <span>House</span>
              <span>Guest</span>
              <span>Dates</span>
              <span>Amount</span>
              <span>Payment</span>
            </div>
            {bookings.length === 0 ? (
              <p className="muted empty-state">No bookings yet.</p>
            ) : (
              bookings.map((booking) => (
                <div className="booking-row" key={booking.id}>
                  <span>{booking.houseName}</span>
                  <span>{booking.guestName}</span>
                  <span>{booking.dates}</span>
                  <span>KSh {Number(booking.amount || 0).toLocaleString()}</span>
                  <select
                    value={booking.paymentStatus}
                    onChange={(event) => onUpdateBookingStatus(booking.id, event.target.value)}
                  >
                    <option>Pending</option>
                    <option>Received</option>
                  </select>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Admin;
