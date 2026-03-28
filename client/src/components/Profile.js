import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./Profile.css";

const Profile = ({ walletAddress }) => {
  const { user, updateProfile, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  // Auto-link wallet on first render if not already linked
  const linkWallet = async () => {
    if (walletAddress && user && user.wallet_address !== walletAddress) {
      try {
        await updateProfile({ wallet_address: walletAddress });
      } catch (e) { /* silent */ }
    }
  };

  const handleOpen = () => {
    linkWallet();
    setOpen(true);
    setEditing(false);
    setError("");
    setSuccess("");
    setUsername(user?.username || "");
    setPassword("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    const updates = {};
    if (username !== user.username) updates.username = username;
    if (password) updates.password = password;
    if (Object.keys(updates).length === 0) { setEditing(false); return; }
    setBusy(true);
    try {
      await updateProfile(updates);
      setSuccess("Profile updated!");
      setEditing(false);
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally { setBusy(false); }
  };

  if (!user) return null;

  const initials = user.username ? user.username.slice(0, 2).toUpperCase() : "U";

  return (
    <>
      {/* Avatar bubble */}
      <button className="profile-bubble" onClick={handleOpen} title="Profile">
        {user.avatar_url ? (
          <img src={user.avatar_url} alt="avatar" />
        ) : (
          <span>{initials}</span>
        )}
      </button>

      {/* Profile panel */}
      {open && (
        <div className="profile-overlay" onClick={() => setOpen(false)}>
          <div className="profile-panel" onClick={(e) => e.stopPropagation()}>
            <button className="profile-close" onClick={() => setOpen(false)}>&times;</button>

            <div className="profile-header">
              <div className="profile-avatar-lg">
                {user.avatar_url ? (
                  <img src={user.avatar_url} alt="avatar" />
                ) : (
                  <span>{initials}</span>
                )}
              </div>
              <h2>{user.username}</h2>
              <p className="profile-email">{user.email}</p>
            </div>

            {error && <div className="profile-msg profile-err">{error}</div>}
            {success && <div className="profile-msg profile-ok">{success}</div>}

            {!editing ? (
              <div className="profile-details">
                <div className="profile-row">
                  <span className="profile-label">Username</span>
                  <span className="profile-value">{user.username}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">Email</span>
                  <span className="profile-value">{user.email}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">Wallet</span>
                  <span className="profile-value profile-wallet">
                    {user.wallet_address || walletAddress || "Not connected"}
                  </span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">Member since</span>
                  <span className="profile-value">
                    {new Date(user.created_at).toLocaleDateString()}
                  </span>
                </div>

                <div className="profile-actions">
                  <button className="profile-edit-btn" onClick={() => setEditing(true)}>
                    Edit Profile
                  </button>
                  <button className="profile-logout-btn" onClick={logout}>
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <form className="profile-edit-form" onSubmit={handleSave}>
                <label>Username</label>
                <input value={username} onChange={(e) => setUsername(e.target.value)} required />
                <label>New Password <small>(leave blank to keep current)</small></label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                <div className="profile-edit-actions">
                  <button type="submit" className="profile-save-btn" disabled={busy}>
                    {busy ? "Saving..." : "Save"}
                  </button>
                  <button type="button" className="profile-cancel-btn" onClick={() => { setEditing(false); setError(""); }}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;
