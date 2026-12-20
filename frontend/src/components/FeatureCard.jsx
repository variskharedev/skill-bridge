function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm text-center hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>

      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>

      <p className="text-gray-600 mt-3">{description}</p>
    </div>
  );
}

export default FeatureCard;
