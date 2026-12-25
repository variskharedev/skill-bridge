function Hero() {
  return (
    <section id="home" className="bg-indigo-50 px-4 py-24 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
        Learn a Skill.
        <span className="block text-indigo-600">Share a Skill.</span>
      </h1>

      <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto">
        Connect with people, exchange knowledge and grow together without paying
        for courses.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="#register"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Get Started
        </a>
        <a
          href="#how-it-works"
          className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-100"
        >
          How it works
        </a>
        <a
          href="#explore"
          className="bg-indigo-600 text-white
        px-6 py-3 rounded-lg
        hover:bg-indigo-700"
        >
          Explore Skills
        </a>
      </div>
    </section>
  );
}

export default Hero;
