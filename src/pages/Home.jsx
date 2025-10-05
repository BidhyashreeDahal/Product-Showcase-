function Home() {
    return (
        <div className="text-center py-16 bg-gradient-to-r from-gray-100 to-gray-200">
            <h1 className="text-5xl font-extrabold text-indigo-700 mb-6">
                Welcome to MyStore
            </h1>
            <p className="text-lg text-gray-700 max-w-xl mx-auto">
                Explore our amazing collection of products. High quality, best prices, and hand-picked just for you!
            </p>
            <button className="mt-8 px-6 py-3 bg-indigo-600 text-white text-lg rounded-xl shadow hover:bg-indigo-700 transition">
                Shop Now
            </button>
        </div>
    );
}

export default Home;
