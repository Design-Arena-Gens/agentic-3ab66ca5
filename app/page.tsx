import Link from "next/link";

const manifesto = [
  {
    title: "Meaningful Flow",
    description:
      "Mffj is a philosophy of crafting digital experiences that feel deliberate, fluid, and human."
  },
  {
    title: "Form Follows Joy",
    description:
      "Every interface should invite curiosity. Playful motion, rich color, and tactile feedback keep people engaged."
  },
  {
    title: "Future-Friendly Journey",
    description:
      "Design for adaptability. Mffj keeps teams agile by building modular systems that evolve with new ideas."
  }
];

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <p className="badge">Manifesto</p>
        <h1>Mffj</h1>
        <p className="lead">
          A creative codex for makers who blend art, code, and community to build unforgettable products.
        </p>
        <Link className="cta" href="#principles">
          Explore the Principles
        </Link>
      </header>

      <section className="section" id="principles">
        {manifesto.map(({ title, description }) => (
          <article key={title} className="card">
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>

      <section className="section grid">
        <article className="card emphasis">
          <h2>Design Sprints Reimagined</h2>
          <p>
            The Mffj cadence blends rapid iteration with reflective pauses. Teams move fast, but never skip the
            moment to ask “why?”. Align culture, product, and brand in a single weekly rhythm.
          </p>
        </article>
        <article className="card">
          <h3>Toolkit</h3>
          <ul>
            <li>Story-driven briefs</li>
            <li>Immersive prototypes</li>
            <li>Collaborative critiques</li>
            <li>Living design heuristics</li>
          </ul>
        </article>
        <article className="card">
          <h3>Signals</h3>
          <p>
            Track the emotional pulse of your product through weekly feedback rituals. Use that signal to guide
            roadmap decisions and delight metrics.
          </p>
        </article>
      </section>

      <footer className="footer">
        <div>
          <h2>Join the Mffj Circle</h2>
          <p>
            Receive monthly prompts, curated resources, and stories from teams practicing Mffj across the globe.
          </p>
        </div>
        <form className="form" action="https://mffj.example.com/subscribe" method="post">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@mffj.club" required />
          <button type="submit">Subscribe</button>
        </form>
      </footer>
    </main>
  );
}
