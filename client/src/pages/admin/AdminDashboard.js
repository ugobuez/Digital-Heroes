import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

function Admin() {
  const [users, setUsers] = useState([]);
  const [scores, setScores] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: usersData } = await supabase.from("profiles").select("*");
    const { data: scoresData } = await supabase.from("scores").select("*");

    setUsers(usersData || []);
    setScores(scoresData || []);
  };

  const runDraw = () => {
    if (scores.length === 0) return alert("No scores");

    const winners = scores.sort(() => 0.5 - Math.random()).slice(0, 3);

    alert("🏆 Winners selected!");
    console.log(winners);
  };

  return (
    <div className="container py-5">

      <h2 className="mb-4 text-danger">🧑‍💼 Admin Panel</h2>

      <button className="btn btn-danger mb-4" onClick={runDraw}>
        🎯 Run Monthly Draw
      </button>

      <div className="row">

        <div className="col-md-6">
          <div className="card p-3 shadow border-0">
            <h5>👥 Users</h5>
            {users.map((u) => (
              <div key={u.id} className="border-bottom py-2">
                {u.email} <span className="badge bg-dark">{u.role}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3 shadow border-0">
            <h5>🏌️ Scores</h5>
            {scores.map((s) => (
              <div key={s.id} className="border-bottom py-2">
                {s.score} — {s.user_id}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Admin;