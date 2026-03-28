import { createContext, useContext, useState, useEffect } from "react";

const API = "http://localhost:8000";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("bb_token"));
  const [loading, setLoading] = useState(true);

  // On mount – revalidate saved token
  useEffect(() => {
    if (!token) { setLoading(false); return; }
    fetch(`${API}/profile.php`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setUser(d.user))
      .catch(() => { localStorage.removeItem("bb_token"); setToken(null); })
      .finally(() => setLoading(false));
  }, [token]);

  const register = async (username, email, password) => {
    const res = await fetch(`${API}/register.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data; // contains verification_code (dev only)
  };

  const verify = async (email, code) => {
    const res = await fetch(`${API}/verify.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
  };

  const login = async (email, password) => {
    const res = await fetch(`${API}/login.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    localStorage.setItem("bb_token", data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    if (token) {
      await fetch(`${API}/logout.php`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    // Disconnect wallet so the next login forces a fresh wallet prompt
    if (window.ethereum) {
      try {
        await window.ethereum.request({
          method: "wallet_revokePermissions",
          params: [{ eth_accounts: {} }],
        });
      } catch (e) {
        // Not all wallets support this method — safe to ignore
      }
    }
    localStorage.removeItem("bb_token");
    setToken(null);
    setUser(null);
  };

  const updateProfile = async (updates) => {
    const res = await fetch(`${API}/profile.php`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setUser(data.user);
    return data;
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, register, verify, login, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
