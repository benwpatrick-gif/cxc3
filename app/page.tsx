import Header from "@/components/Header";
import Epigraph from "@/components/Epigraph";
import Statement from "@/components/Statement";

export default function Page() {
  return (
    <main className="container">
      <Header />

      <section className="mt-16 reveal in">
        <p className="muted">codeXcroma</p>
        <h1 className="h1 mt-2">Digital détournement of archival manuscripts<br/>exploring the endurance of ruin.</h1>
        <p className="lead mt-3">A codex of color at the threshold.</p>

        {/* Image placeholder: replace /hero.jpg with your artwork once uploaded to /public */}
        <figure className="mt-6 border border-border rounded-2xl overflow-hidden bg-[var(--bg-soft)]">
          <img src="/hero.jpg" alt="codeXcroma hero placeholder — replace with your artwork" className="w-full h-auto" />
          <figcaption className="p-3 muted">Drop your image into <code>/public/hero.jpg</code> to replace this placeholder.</figcaption>
        </figure>
      </section>

      <section className="mt-8 card reveal">
        <h2 className="h2">Epigraph</h2>
        <Epigraph />
      </section>

      <section id="statement" className="mt-4 reveal">
        <Statement />
      </section>

      <footer className="mt-12 mb-24 text-center muted">
        © {new Date().getFullYear()} codeXcroma · cXc
      </footer>
    </main>
  );
}
