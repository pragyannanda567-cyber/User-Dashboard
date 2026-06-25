function Dashboard({ user }) {
  const cardStyle = {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    marginBottom: "15px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "500px",
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#1e3c72",
            marginBottom: "30px",
          }}
        >
          User Dashboard
        </h1>

        <div style={cardStyle}>
          <h3 style={{ color: "#666", marginBottom: "8px" }}>Name</h3>
          <p
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#333",
            }}
          >
            {user.name}
          </p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: "#666", marginBottom: "8px" }}>Email</h3>
          <p
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#333",
            }}
          >
            {user.email}
          </p>
        </div>

        <div style={cardStyle}>
          <h3 style={{ color: "#666", marginBottom: "8px" }}>Age</h3>
          <p
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#333",
            }}
          >
            {user.age}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;