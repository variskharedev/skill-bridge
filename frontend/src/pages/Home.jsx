import NavBar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";
import Explore from "./Explore";
import Register from "../components/Register";
function Home() {
  const features = [
    {
      id: 1,
      icon: "👤",
      title: "Create Profile",
      description: "Add the skills you can teach and want to learn.",
    },
    {
      id: 2,
      icon: "🤝",
      title: "Find a Match",
      description: "Connect withy people who have complementary skills.",
    },
    {
      id: 3,
      icon: "🎥",
      title: "Start-Learning",
      description: "Exchange knowledge interactive learning sessions.",
    },
  ];

  return (
    <>
      <NavBar />
      <Hero />
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          How SkillBridge Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>
      <Explore />
      <Register />
      <Footer />
    </>
  );
}

export default Home;
