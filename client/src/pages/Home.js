function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f8fafc" }}>

      {/* HERO SECTION */}
      <div
        style={{
          padding: "100px 20px",
          textAlign: "center",
          background: "linear-gradient(135deg, #ffffff, #e0f2fe)",
        }}
      >
        <h1 style={{ fontSize: "48px", fontWeight: "bold", color: "#0f172a" }}>
          Play Golf. Win Rewards. Change Lives.
        </h1>

        <p style={{ fontSize: "18px", color: "#475569", marginTop: "15px" }}>
          Every subscription supports a charity and enters you into monthly prize draws.
        </p>

        <a
          href="/login"
          style={{
            display: "inline-block",
            marginTop: "25px",
            padding: "12px 28px",
            background: "#0ea5e9",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
            boxShadow: "0 10px 20px rgba(14,165,233,0.3)",
          }}
        >
          Get Started
        </a>
      </div>

      {/* FEATURES */}
      <div style={{ padding: "60px 20px", maxWidth: "1100px", margin: "auto" }}>

        <h2 style={{ textAlign: "center", marginBottom: "40px", color: "#0f172a" }}>
          Why Digital Heroes?
        </h2>

        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>

          <div style={cardStyle}>
            <h3>🎯 Track Scores</h3>
            <p>Log your golf performance and improve over time.</p>
          </div>

          <div style={cardStyle}>
            <h3>🎁 Monthly Draws</h3>
            <p>Every subscription enters you into exciting reward draws.</p>
          </div>

          <div style={cardStyle}>
            <h3>❤️ Support Charity</h3>
            <p>Automatically donate a portion to causes you care about.</p>
          </div>

        </div>
      </div>

      {/* CTA SECTION */}
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background: "#0ea5e9",
          color: "white",
        }}
      >
        <h2>Start your journey today</h2>
        <p>Join golfers making impact worldwide</p>
        <a
          href="/signup"
          style={{
            background: "white",
            color: "#0ea5e9",
            padding: "12px 25px",
            borderRadius: "8px",
            fontWeight: "bold",
            textDecoration: "none",
            display: "inline-block",
            marginTop: "15px",
          }}
        >
          Create Account
        </a>
      </div>

    </div>
  );
}

const cardStyle = {
  flex: 1,
  minWidth: "250px",
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  textAlign: "center",
};

export default Home;