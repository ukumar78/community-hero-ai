import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🚀 Community Hero AI</h2>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/report">Report</Link>
        </li>

        <li>Feed</li>

        <li>Leaderboard</li>
      </ul>
    </nav>
  );
}

export default Navbar; 