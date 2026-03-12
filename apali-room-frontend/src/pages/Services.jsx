const services = [
  {
    title: "Smart Room Search",
    desc: "Find rooms, hostels, PGs, and flats by location and personal preferences.",
  },
  {
    title: "Vacancy Publishing",
    desc: "Owners can list properties quickly and manage incoming requests in one place.",
  },
  {
    title: "Request Management",
    desc: "A straightforward workflow to send, receive, and track room requests.",
  },
  {
    title: "Secure Accounts",
    desc: "Authentication and protected routes to keep user journeys safe and private.",
  },
];

const Services = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
      <section className="section-reveal surface-panel rounded-3xl p-8 sm:p-12">
        <p className="theme-pill">Services</p>
        <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
          Everything needed for a better rental flow
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200">
          ApaliRoom combines discovery, communication, and request management in a single product
          experience tailored for both seekers and owners.
        </p>
      </section>

      <section className="mt-10 grid gap-6 sm:grid-cols-2">
        {services.map((service, index) => (
          <article
            key={service.title}
            className="section-reveal surface-panel rounded-2xl p-7"
            style={{animationDelay: `${(index + 1) * 0.12}s`}}
          >
            <h3 className="text-2xl font-bold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-200">{service.desc}</p>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Services;
