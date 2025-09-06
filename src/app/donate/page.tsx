
const DonatePage = () => {
  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Support Our Ministry</h2>
        <p className="mt-4 text-lg text-gray-600">
          Your generous giving allows us to continue our mission of spreading the love of Christ and serving our community. We are grateful for your partnership in the gospel.
        </p>
        <div className="mt-8">
          <a 
            href="#" 
            className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300"
          >
            Give Online
          </a>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8">
          <h3 className="text-2xl font-bold text-gray-800">Other Ways to Give</h3>
          <p className="mt-4 text-lg text-gray-600">You can also give in person during our weekly services or mail a check to:</p>
          <div className="mt-4 text-lg text-gray-600">
            <p className="font-bold">Gloria Dei Lutheran Church</p>
            <p>108 Brown St</p>
            <p>Tecumseh, MI 49286</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonatePage;
