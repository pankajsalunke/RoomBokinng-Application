const StatCard = ({title, value}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:bg-blue-50 cursor-pointer group">
      <p className="text-gray-500 text-sm mb-2 transition-colors duration-300 group-hover:text-blue-600">
        {title}
      </p>

      <h3 className="text-4xl font-bold text-gray-800 transition-all duration-300 group-hover:text-blue-700 group-hover:scale-105">
        {value}
      </h3>

      <div className="mt-4 h-1 w-0 bg-blue-600 rounded-full transition-all duration-300 group-hover:w-full"></div>
    </div>
  );
};

export default StatCard;
