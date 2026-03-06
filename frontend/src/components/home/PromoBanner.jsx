const PromoBanner = () => (
  <section className="section-shell">
    <div className="app-container">
      <div className="grid gap-6 rounded-3xl border border-[#d5c8b0] bg-gradient-to-r from-[#1d4b3f] via-[#1f5a4a] to-[#2f6d5b] p-8 text-white shadow-card md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#efe6d6]">Spring Signature Drop</p>
          <h3 className="mt-3 text-3xl font-bold md:text-4xl">Limited Editorial Capsule</h3>
          <p className="mt-3 max-w-xl text-sand-100">
            Clean silhouettes, elevated fabrics, and polished cuts inspired by premium contemporary fashion studios.
          </p>
        </div>
        <div className="rounded-2xl border border-white/30 bg-white/15 p-6 backdrop-blur">
          <p className="text-sm text-sand-100">Limited Time</p>
          <p className="mt-1 text-2xl font-bold">Up to 30% Off</p>
          <p className="mt-2 text-sm text-sand-100">On selected outerwear, essentials, and statement pieces.</p>
        </div>
      </div>
    </div>
  </section>
);

export default PromoBanner;
