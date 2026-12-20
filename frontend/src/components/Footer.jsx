function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center py-6">
      <h2 className="text-xl font-bold">SkillBridge</h2>
      <p className="text-gray-400 mt-2">Learn together. Grow together</p>

      <p className="text-sm text-gray-400 mt-4">
        ©{new Date().getFullYear()} SkillBridge
      </p>
    </footer>
  );
}

export default Footer;
