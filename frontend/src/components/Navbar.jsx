function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">SkillBridge</h1>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 text-gray-600">
            <a href="#home">Home</a>
            <a href="#how-it-works">How it works</a>
            <a href="#explore" className="hover:text-indigo-600">
              Explore Skills
            </a>
          </div>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
