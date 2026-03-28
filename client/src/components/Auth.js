import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./Auth.css";

const Auth = () => {
  const { register, login } = useAuth();

  // "login" | "register"
  const [view, setView] = useState("login");

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  const reset = () => {
    setError(""); setSuccess("");
  };

  /* ── Register ─────────────────────────── */
  const handleRegister = async (e) => {
    e.preventDefault();
    reset();
    if (password !== confirmPw) { setError("Passwords do not match"); return; }
    setBusy(true);
    try {
      const data = await register(username, email, password);
      setSuccess(data.message);
      setTimeout(() => { setView("login"); reset(); }, 1500);
    } catch (err) {
      setError(err.message);
    } finally { setBusy(false); }
  };

  /* ── Login ────────────────────────────── */
  const handleLogin = async (e) => {
    e.preventDefault();
    reset();
    setBusy(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
    } finally { setBusy(false); }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1 className="auth-logo">Block-Box</h1>
        <p className="auth-subtitle">Decentralized file storage on the blockchain</p>

        {/* ── Tabs ─── */}
        <div className="auth-tabs">
            <button className={view === "login" ? "active" : ""} onClick={() => { setView("login"); reset(); }}>
              Sign In
            </button>
            <button className={view === "register" ? "active" : ""} onClick={() => { setView("register"); reset(); }}>
              Sign Up
            </button>
          </div>

        {error && <div className="auth-msg auth-error">{error}</div>}
        {success && <div className="auth-msg auth-success">{success}</div>}

        {/* ── Login Form ─── */}
        {view === "login" && (
          <form onSubmit={handleLogin} className="auth-form">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
            <button type="submit" className="auth-btn" disabled={busy}>
              {busy ? "Signing in..." : "Sign In"}
            </button>
          </form>
        )}

        {/* ── Register Form ─── */}
        {view === "register" && (
          <form onSubmit={handleRegister} className="auth-form">
            <label>Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required placeholder="blockchainuser" />
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Min 6 characters" />
            <label>Confirm Password</label>
            <input type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} required placeholder="Re-enter password" />
            <button type="submit" className="auth-btn" disabled={busy}>
              {busy ? "Creating account..." : "Create Account"}
            </button>
          </form>
        )}


      </div>
    </div>
  );
};

export default Auth;
