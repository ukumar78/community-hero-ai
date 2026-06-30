function Leaderboard() {

  const users = [
    { name: "Umang", points: 120 },
    { name: "Rahul", points: 95 },
    { name: "Ankit", points: 80 },
    { name: "Priya", points: 70 },
    { name: "Aman", points: 55 },
  ];

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
      }}
    >
      <h1>🏆 Leaderboard</h1>

      {users.map((user, index) => (
        <div
          key={index}
          style={{
            padding: "15px",
            marginTop: "15px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <strong>
            #{index + 1} {user.name}
          </strong>

          <span>{user.points} pts</span>
        </div>
      ))}
    </div>
  );
}

export default Leaderboard; 