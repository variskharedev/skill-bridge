import { useState, useEffect } from "react";

import SkillCard from "../components/SkillCard";

import { getSkills } from "../services/skillService";

function Explore() {
  const [skills, setSkills] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadSkills() {
      try {
        const data = await getSkills(controller.signal);

        setSkills(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadSkills();

    return () => controller.abort();
  }, []);

  const filteredSkills = skills.filter((skill) =>
    skill.teach.toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <section id="explore" className="bg-gray-50 px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold">
          Find your learning partner
        </h1>

        <p className="text-gray-500 mt-3">
          Discover people who can teach you something new.
        </p>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Java, Python, React..."
          className="w-full md:w-96 mt-6 p-3
                        bg-white border border-gray-300
                        rounded-lg focus:outline-none
                        focus:ring-2 focus:ring-indigo-500"
        />

        {loading && <p className="mt-8 text-indigo-600">Loading skills...</p>}

        {error && <p className="mt-8 text-red-600">{error}</p>}

        {!loading && !error && filteredSkills.length === 0 && (
          <p className="mt-8 text-gray-500">No matching skills found.</p>
        )}

        {!loading && !error && (
          <div
            className="grid grid-cols-1
                        md:grid-cols-2 lg:grid-cols-3
                        gap-6 mt-8"
          >
            {filteredSkills.map((skill) => (
              <SkillCard
                key={skill.id}
                name={skill.name}
                teach={skill.teach}
                learn={skill.learn}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Explore;
