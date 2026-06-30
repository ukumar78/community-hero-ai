import { storage } from "../services/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"; 
import { analyzeImage } from "../services/api";
import { db } from "../services/firebase";
import { collection, addDoc } from "firebase/firestore"; 
import { useState } from "react";
import "../styles/Report.css";

function Report() {

  const [image, setImage] = useState(null); 
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false); 
  const [location, setLocation] = useState("");
const [category, setCategory] = useState("");
const [description, setDescription] = useState(""); 

  function handleImage(event) {
    setImage(event.target.files[0]);
  }
  async function handleAnalyze() {

  if (!image) {
    alert("Please select an image first.");
    return;
  }

  try {

    setLoading(true);

    const aiResult = await analyzeImage(image);

    setResult(aiResult);

  } catch (error) {

    console.error(error);

    alert("AI Error");

  } finally {

    setLoading(false);

  }
} 

async function handleSubmit() {

  if (!location || !category || !description) {
    alert("Please fill all fields");
    return;
  }

  try {

    await addDoc(collection(db, "reports"), {
      location,
      category,
      description,
      imageName: image ? image.name : "",
      createdAt: new Date(),
    });

    alert("Report Submitted Successfully!");

    setLocation("");
    setCategory("");
    setDescription("");
    setImage(null);
    setResult("");

  } catch (error) {
  console.error("Frontend Error:", error);
  alert(error.message);
} 
} 

  return (
    <div className="report-container">

      <h1>📸 Report an Issue</h1>

      <p>Upload a photo of the civic issue.</p>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />
      <input
  type="text"
  placeholder="Enter Location"
  value={location}
  onChange={(e) => setLocation(e.target.value)}
/>

<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="">Select Category</option>
  <option value="Garbage">Garbage</option>
  <option value="Pothole">Pothole</option>
  <option value="Street Light">Street Light</option>
  <option value="Water Leakage">Water Leakage</option>
</select>

<textarea
  placeholder="Describe the issue"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
></textarea> 

      {image && (
        <p>
          Selected Image:
          <strong> {image.name}</strong>
        </p>
      )}

      <button onClick={handleAnalyze}>
  {loading ? "Analyzing..." : "Analyze with AI"}
</button> 

<button onClick={handleSubmit}>
  Submit Report
</button>
{result && (
  <div
    style={{
      marginTop: "20px",
      padding: "15px",
      background: "#f5f5f5",
      borderRadius: "10px",
    }}
  >
    <h3>🤖 AI Analysis</h3>

    <pre
      style={{
        whiteSpace: "pre-wrap",
        fontFamily: "inherit",
      }}
    >
      {result}
    </pre>
  </div>
)}  

    </div>
  );
}

export default Report; 