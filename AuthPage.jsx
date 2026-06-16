import React, { useState } from "react";

const AuthPage = ({ onAuth }) => {
  const [mode, setMode] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const getUsers = () =>
    JSON.parse(localStorage.getItem("users")) || [];

  const saveUsers = (users) =>
    localStorage.setItem("users", JSON.stringify(users));

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const users = getUsers();

    /* ================= LOGIN ================= */
    if (mode === "login") {
      const emailExists = users.find(
        (u) => u.email === email
      );

      if (!emailExists) {
        setError("You don’t have an account. Please create one.");
        setMode("signup"); // 👉 auto redirect to signup
        return;
      }

      if (emailExists.password !== password) {
        setError("Incorrect password");
        return;
      }

      onAuth(email);
    }

    /* ================= SIGNUP ================= */
    else {
      if (!name || !email || !password || !confirmPassword) {
        setError("All fields are required");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      const emailExists = users.some(
        (u) => u.email === email
      );

      if (emailExists) {
        setError("Email already registered. Please login.");
        setMode("login");
        return;
      }

      const newUser = { name, email, password };
      users.push(newUser);
      saveUsers(users);

      alert("Account created successfully! Please login.");
      setMode("login");
      setName("");
      setPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <div className="glass p-10 rounded-3xl border border-white/10 shadow-2xl">
        <h2 className="text-3xl font-bold mb-2 text-center">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h2>

        <p className="text-gray-500 text-center mb-8 text-sm">
          {mode === "login"
            ? "Sign in to continue"
            : "Create a new account"}
        </p>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NAME (Signup only) */}
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3"
            required
          />

          {/* CONFIRM PASSWORD (Signup only) */}
          {mode === "signup" && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3"
              required
            />
          )}

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold"
          >
            {mode === "login" ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
            }}
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            {mode === "login"
              ? "New user? Create an account"
              : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
