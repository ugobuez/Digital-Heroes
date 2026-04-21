import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  
const signup = async () => {
  if (!name || !email || !password) {
    return alert("Fill all fields");
  }

  setLoading(true);

  try {
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) throw signUpError;

    const user = data.user;

    if (!user) throw new Error("Signup failed");

    const { error: profileError } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        email,
        name,
        role: "user",
      });

    if (profileError) throw profileError;

    alert("Account created 🎉");
    navigate("/login");

  } catch (err) {
    console.error(err);
    alert(err.message);
  }

  setLoading(false);
};
  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #e0f2fe, #f8fafc)",
      }}
    >
      <div
        className="card p-4 shadow-lg border-0"
        style={{ width: "420px", borderRadius: "16px" }}
      >
        <h3 className="text-center mb-3 fw-bold">Create Account</h3>

        <input
          className="form-control mb-3"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn btn-dark w-100"
          onClick={signup}
          disabled={loading}
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>

        <p className="text-center mt-3 mb-0">
          Already have an account?{" "}
          <span
            className="text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}