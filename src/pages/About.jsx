import { houses } from "../data/houses.js";

function About() {
  return (
    <main className="page">
      <section className="section about-layout">
        <div>
          <p className="eyebrow">About Us</p>
          <h1>We help people find comfortable coastal homes.</h1>
          <p className="muted">
            Shoreline Retreats lists carefully selected houses for guests who want clean
            spaces, good locations, and an easy booking experience.
          </p>
          <div className="stats">
            <span><strong>5</strong>Available houses</span>
            <span><strong>4</strong>Coastal locations</span>
            <span><strong>24h</strong>Reply time</span>
          </div>
        </div>
        <img src={houses[0].image} alt="A featured Shoreline home" />
      </section>
    </main>
  );
}

export default About;
