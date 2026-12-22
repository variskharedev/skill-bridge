function SkillCard({ name, teach, learn }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">

            <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl font-bold">
                {name.charAt(0).toUpperCase()}
            </div>

            <h2 className="text-xl font-bold mt-4">
                {name}
            </h2>

            <p className="text-sm text-gray-500 mt-4">
                Can Teach
            </p>

            <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full mt-1">
                {teach}
            </span>

            <p className="text-sm text-gray-500 mt-4">
                Wants to Learn
            </p>

            <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full mt-1">
                {learn}
            </span>

            <button className="w-full mt-6 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                View Profile
            </button>

        </div>
    );
}

export default SkillCard;