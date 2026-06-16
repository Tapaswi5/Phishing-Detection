import React, { useState, useEffect } from "react";
import { HashRouter, Routes, Route, Navigate, Link } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import DashboardPage from "./components/DashboardPage";
import History from "./components/History";
import Profile from "./components/Profile";

const App = () => {
  const [user, setUser] = useState(null);
  const [scans, setScans] = useState([]);

  // 🔹 helper: user-specific scan key
  const getScanKey = (email) => `phishshield_scans_${email}`;

  // 🔹 Load user on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("phishshield_user");
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);

      const savedScans = localStorage.getItem(
        getScanKey(userData.email)
      );
      setScans(savedScans ? JSON.parse(savedScans) : []);
    }
  }, []);

  // 🔹 Login
  const handleLogin = (email) => {
    const userData = {
      email,
      joinedDate: "2026",
    };

    setUser(userData);
    localStorage.setItem(
      "phishshield_user",
      JSON.stringify(userData)
    );

    // ✅ load ONLY this user's scans
    const savedScans = localStorage.getItem(getScanKey(email));
    setScans(savedScans ? JSON.parse(savedScans) : []);
  };

  // 🔹 Logout (do NOT delete scans)
  const handleLogout = () => {
    setUser(null);
    setScans([]);
    localStorage.removeItem("phishshield_user");
  };

  // 🔹 Save scan for CURRENT user only
  const addNewScan = (scan) => {
    if (!user) return;

    const updatedScans = [scan, ...scans];
    setScans(updatedScans);

    localStorage.setItem(
      getScanKey(user.email),
      JSON.stringify(updatedScans)
    );
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-950 text-gray-100">

        {/* NAV BAR */}
        <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">
              P
            </div>
            <span className="text-xl font-bold">
              PhishShield <span className="text-blue-500">AI</span>
            </span>
          </Link>

          <div className="flex gap-6 items-center">
            {user && (
              <>
                <Link to="/dashboard">Scan</Link>
                <Link to="/history">History</Link>
                <Link to="/profile">Profile</Link>
              </>
            )}

            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-white/10 rounded-full"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/auth"
                className="px-6 py-2 bg-blue-600 rounded-full"
              >
                Sign In
              </Link>
            )}
          </div>
        </nav>

        {/* ROUTES */}
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<LandingPage />} />

            <Route
              path="/auth"
              element={
                !user ? (
                  <AuthPage onAuth={handleLogin} />
                ) : (
                  <Navigate to="/dashboard" />
                )
              }
            />

            <Route
              path="/dashboard"
              element={
                user ? (
                  <DashboardPage user={user} onNewScan={addNewScan} />
                ) : (
                  <Navigate to="/auth" />
                )
              }
            />

            <Route
              path="/history"
              element={
                user ? (
                  <History scans={scans} />
                ) : (
                  <Navigate to="/auth" />
                )
              }
            />

            <Route
              path="/profile"
              element={
                user ? (
                  <Profile profile={user} scans={scans} />
                ) : (
                  <Navigate to="/auth" />
                )
              }
            />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
