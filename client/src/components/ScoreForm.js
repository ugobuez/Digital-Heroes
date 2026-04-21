import { useState, useContext } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "../context/AuthContext";

export default function ScoreForm() {
  const { user } = useContext(AuthContext);
  const [score, setScore] = useState("");
  const [date, setDate] = useState("");

  const submitScore = async () => {
    if (!user) return alert("Login required");

    await supabase.from("scores").insert([
      {
        user_id: user.id,
        score: Number(score),
        date,
      },
    ]);

    alert("Score saved!");
  };

  return (
    <div className="card p-3">
      <h4>Enter Score</h4>

      <input
        type="number"
        className="form-control my-2"
        placeholder="Score (1-45)"
        onChange={(e) => setScore(e.target.value)}
      />

      <input
        type="date"
        className="form-control my-2"
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="btn btn-primary" onClick={submitScore}>
        Submit
      </button>
    </div>
  );
}