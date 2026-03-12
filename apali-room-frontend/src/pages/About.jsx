const values = [
  {
    title: "Clarity First",
    text: "Listings include practical details so users can decide quickly with confidence.",
  },
  {
    title: "Trusted Connections",
    text: "A request-based flow helps seekers and owners engage more seriously from day one.",
  },
  {
    title: "Faster Outcomes",
    text: "Our design reduces friction and helps users move from search to confirmation faster.",
  },
];

const About = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <section className="section-reveal surface-panel overflow-hidden rounded-3xl p-8 sm:p-12">
        <p className="theme-pill !border-teal-300/40 !bg-teal-500/15 !text-teal-100">About ApaliRoom</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold text-white sm:text-5xl">
          A room platform focused on real user decisions
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200">
          ApaliRoom is built to simplify room hunting and vacancy management through a clean
          experience, trustworthy listing flow, and direct communication between seekers and owners.
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-3">
        {values.map((value, index) => (
          <article
            key={value.title}
            className="section-reveal surface-panel rounded-2xl p-6"
            style={{animationDelay: `${(index + 1) * 0.12}s`}}
          >
            <h2 className="text-xl font-bold text-white">{value.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">{value.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default About;
