import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [scores, setScores] = useState([]);
  const [score, setScore] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🔐 INIT USER
  useEffect(() => {
    const init = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data?.user) {
        return navigate("/login");
      }

      setUser(data.user);
      loadScores(data.user.id);
    };

    init();
  }, [navigate]);

  // 📊 LOAD SCORES (SAFE + ERROR HANDLING)
  const loadScores = async (userId) => {
    try {
      const { data, error } = await supabase
        .from("scores")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) {
        console.error("Load error:", error.message);
        return;
      }

      setScores(data ?? []);
    } catch (err) {
      console.error("Unexpected error:", err.message);
    }
  };

  // ➕ ADD SCORE (FULL SAFE VERSION)
  const addScore = async () => {
    if (loading) return;

    if (!score || !date) {
      return alert("Fill all fields");
    }

    const numericScore = Number(score);

    if (numericScore < 1 || numericScore > 45) {
      return alert("Score must be between 1–45");
    }

    if (!user?.id) {
      return alert("User not found. Please login again.");
    }

    setLoading(true);

    try {
      // ✅ CHECK DUPLICATE DATE
      const { data: existing, error: existError } = await supabase
        .from("scores")
        .select("id")
        .eq("user_id", user.id)
        .eq("date", date);

      if (existError) throw existError;

      if (existing && existing.length > 0) {
        throw new Error("Score already exists for this date");
      }

      // ✅ GET CURRENT SCORES
      const { data: current, error: currentError } = await supabase
        .from("scores")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: true });

      if (currentError) throw currentError;

      // ✅ KEEP ONLY LAST 5
      if (current && current.length >= 5) {
        const oldest = current[0];

        const { error: deleteError } = await supabase
          .from("scores")
          .delete()
          .eq("id", oldest.id);

        if (deleteError) throw deleteError;
      }

      // ✅ INSERT NEW SCORE
      const { error: insertError } = await supabase
        .from("scores")
        .insert({
          user_id: user.id,
          score: numericScore,
          date,
        });

      if (insertError) throw insertError;

      // ✅ RESET FORM
      setScore("");
      setDate("");

      // 🔄 RELOAD
      await loadScores(user.id);

    } catch (err) {
      console.error("Add score error:", err.message);
      alert(err.message);
    }

    setLoading(false);
  };

  return (
    <div
      className="container py-5"
      style={{ maxWidth: "1000px" }}
    >
      {/* HEADER */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">
          🏌️ Digital Heroes Dashboard
        </h2>
        <p className="text-muted">
          Track your performance & win rewards
        </p>
      </div>

      {/* USER */}
      {user && (
        <div className="card p-3 mb-4 shadow-sm border-0">
          <strong>{user.email}</strong>
        </div>
      )}

      <div className="row g-4">

        {/* ADD SCORE */}
        <div className="col-md-6">
          <div className="card p-4 shadow border-0 rounded-4">
            <h5 className="text-success mb-3">➕ Add Score</h5>

            <input
              type="number"
              className="form-control my-2"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Score (1–45)"
            />

            <input
              type="date"
              className="form-control my-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button
              className="btn btn-success w-100 mt-3"
              onClick={addScore}
              disabled={loading}
            >
              {loading ? "Saving..." : "Add Score"}
            </button>
          </div>
        </div>

        {/* SCORES */}
        <div className="col-md-6">
          <div className="card p-4 shadow border-0 rounded-4">
            <h5 className="text-warning mb-3">📊 Last 5 Scores</h5>

            {scores.length === 0 ? (
              <p className="text-muted">No scores yet</p>
            ) : (
              scores.map((s) => (
                <div
                  key={s.id}
                  className="d-flex justify-content-between border-bottom py-2"
                >
                  <span>{s.date}</span>
                  <strong className="text-primary">
                    {s.score}
                  </strong>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;