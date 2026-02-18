
const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
     
      <div className="bg-slate-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Apali Room
          </h1>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Apali Room is a platform that helps people find rooms, PGs, hostels,
            and flats easily while connecting owners with genuine seekers.
          </p>
        </div>
      </div>

     
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            Our mission is to simplify the room-hunting process by providing a
            secure, transparent, and user-friendly platform where seekers and
            owners can connect directly without hassle.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Why Apali Room?</h2>
          <ul className="space-y-3 text-gray-700">
            <li>✔ Easy room search by city and type</li>
            <li>✔ Direct connection between owner and seeker</li>
            <li>✔ Secure login & verified users</li>
            <li>✔ Request-based booking system</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
