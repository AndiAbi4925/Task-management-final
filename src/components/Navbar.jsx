export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎬</span>
            <span className="text-xl font-bold text-white">ContentPro</span>
          </div>
          <div className="flex gap-4">
            <span className="text-white text-sm">Dashboard</span>
          </div>
        </div>
      </div>
    </nav>
  );
}