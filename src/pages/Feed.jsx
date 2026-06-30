import { useEffect, useState } from "react";
import { db } from "../services/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

function Feed() {

  const [reports, setReports] = useState([]);

  useEffect(() => {

    async function fetchReports() {

      const q = query(
        collection(db, "reports"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setReports(data);
    }

    fetchReports();

  }, []);

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto" }}>

      <h1>🌍 Community Feed</h1>

      {reports.length === 0 ? (
        <p>No Reports Yet</p>
      ) : (

        reports.map(report => (

          <div
            key={report.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginTop: "20px",
              background: "#fff"
            }}
          >

            <h3>{report.category}</h3>

            <p><strong>📍</strong> {report.location}</p>

            <p>{report.description}</p>
            {report.aiAnalysis && (
  <div
    style={{
      marginTop: "10px",
      padding: "10px",
      background: "#f5f5f5",
      borderRadius: "8px",
    }}
  >
    <strong>🤖 AI Analysis</strong>
    <p style={{ whiteSpace: "pre-wrap" }}>
      {report.aiAnalysis}
    </p>
  </div>
)} 

          </div>

        ))

      )}

    </div>
  );
}

export default Feed; 