const services = [
  {
    title: "Room Search",
    desc: "Find rooms, PGs, hostels, and flats based on location and preferences.",
    icon: "🏠",
  },
  {
    title: "Post Vacancy",
    desc: "Owners can easily post room vacancies and manage requests.",
    icon: "📢",
  },
  {
    title: "Request System",
    desc: "Send and receive room requests with accept/reject functionality.",
    icon: "📩",
  },
  {
    title: "Secure Authentication",
    desc: "JWT-based authentication ensures safe and secure access.",
    icon: "🔐",
  },
];

const Services = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-blue-600 text-white py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Our Services</h1>
        <p className="mt-3 text-blue-100">
          Everything you need to find or rent a room
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
