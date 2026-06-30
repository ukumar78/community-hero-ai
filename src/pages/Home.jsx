import { useNavigate } from "react-router-dom"; 
import "../styles/Home.css";

function Home() {
    const navigate = useNavigate(); 
  return (
    <div className="hero">

      <h1>Community Hero AI</h1>

      <p>
        Report local issues like potholes, garbage, water leakage and
        broken streetlights using AI.
      </p>

      <button onClick={() => navigate("/report")}>
    📸 Report an Issue
</button> 

    </div>
  );
}

export default Home; 