import { useEffect, useState } from "react";

const initialBooking = {
  guestName: "",
  guestEmail: "",
  dates: "",
  amount: ""
};

function ProductPageLayout({ existingBooking, house, onBook }) {
  const [booking, setBooking] = useState(initialBooking);
  const [sent, setSent] = useState(false);
  const [showBookedNotice, setShowBookedNotice] = useState(Boolean(existingBooking));

  useEffect(() => {
    setShowBookedNotice(Boolean(existingBooking));
  }, [existingBooking]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBooking((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!onBook || !booking.guestName.trim()) return;
    if (existingBooking) {
      setSent(false);
      setShowBookedNotice(true);
      return;
    }

    onBook({
      ...booking,
      houseName: house.name,
      houseSlug: house.slug,
      amount: booking.amount || house.price.replace(/[^0-9]/g, "")
    });
    setBooking(initialBooking);
    setSent(true);
  };

  return (
    <main className="page">
      {showBookedNotice && (
        <div className="booking-notification" role="alert">
          <button
            aria-label="Close booking notification"
            onClick={() => setShowBookedNotice(false)}
            type="button"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <strong>This house is already booked.</strong>
          <p>
            {existingBooking
              ? `${existingBooking.guestName} booked ${house.name}${
                  existingBooking.dates ? ` for ${existingBooking.dates}` : ""
                }.`
              : "Please choose another available house."}
          </p>
        </div>
      )}
      <section className="section detail-layout">
        <img className="detail-image" src={house.image} alt={house.name} />
        <div className="detail-content">
          <a className="text-link" href="#/products">
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Products
          </a>
          <p className="eyebrow">Product Details</p>
          <h1>{house.name}</h1>
          <p className="muted location">
            <span className="material-symbols-outlined">location_on</span>
            {house.location}
          </p>
          <p className="detail-price">
            {house.price}
            <span>/night</span>
          </p>
          <p className="muted">{house.description}</p>
          <div className="tags large">
            <span>{house.beds}</span>
            <span>{house.baths}</span>
            <span>{house.feature}</span>
          </div>
          <a className="button" href="#/contact">
            Contact Us
          </a>
        </div>
      </section>
      <section className="section compact-top">
        <form className="booking-form" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">Booking</p>
            <h2>{existingBooking ? "Already booked" : "Book this house"}</h2>
          </div>
          <input
            name="guestName"
            onChange={handleChange}
            placeholder="Guest name"
            value={booking.guestName}
          />
          <input
            name="guestEmail"
            onChange={handleChange}
            placeholder="Guest email"
            type="email"
            value={booking.guestEmail}
          />
          <input
            name="dates"
            onChange={handleChange}
            placeholder="Dates e.g. Jun 12 - Jun 15"
            value={booking.dates}
          />
          <input
            name="amount"
            onChange={handleChange}
            placeholder="Amount paid e.g. 4500"
            type="number"
            value={booking.amount}
          />
          <button className="button" disabled={Boolean(existingBooking)} type="submit">
            {existingBooking ? "Already Booked" : "Save Booking"}
          </button>
          {sent && <p className="success-message">Booking saved for admin review.</p>}
        </form>
      </section>
    </main>
  );
}

export default ProductPageLayout;
