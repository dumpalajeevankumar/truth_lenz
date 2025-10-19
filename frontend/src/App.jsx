import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// SVG Icons
const BrainIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#22d3ee" }}
  >
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-1A2.5 2.5 0 0 1 6 19.5v-15A2.5 2.5 0 0 1 8.5 2h1Z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 2.5 2.5h1A2.5 2.5 0 0 0 18 19.5v-15A2.5 2.5 0 0 0 15.5 2h-1Z" />
  </svg>
);

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48">
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    ></path>
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    ></path>
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.617-3.356-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    ></path>
    <path
      fill="#1976D2"
      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.914,34.636,42.7,29.83,43.611,20.083z"
    ></path>
  </svg>
);

export default function App() {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [page, setPage] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    background: isDarkMode
      ? "linear-gradient(to right, #0f172a, #1e293b)"
      : "linear-gradient(to right, #e0f2fe, #bae6fd)",
    color: isDarkMode ? "#e5e7eb" : "#1e293b",
    width: "100vw",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "600px",
    borderRadius: "20px",
    padding: "50px",
    backgroundColor: isDarkMode ? "rgba(31, 41, 55, 0.85)" : "#fff",
    backdropFilter: isDarkMode ? "blur(10px)" : "none",
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid",
    borderColor: isDarkMode ? "#374151" : "#d1d5db",
    backgroundColor: isDarkMode ? "rgba(31,41,55,0.5)" : "#f9fafb",
    color: isDarkMode ? "#f3f4f6" : "#111827",
    fontSize: "16px",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "10px",
    borderRadius: "10px",
    border: "none",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: isDarkMode ? "#22d3ee" : "#3b82f6",
    color: "#fff",
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: isDarkMode ? "#374151" : "#e5e7eb",
    color: isDarkMode ? "#fff" : "#1e293b",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
  };

  const handleGoogleLogin = () => {
    const clientId = "YOUR_GOOGLE_CLIENT_ID"; // Add your Google OAuth client ID
    const redirectUri = "http://localhost:5173/dashboard"; // Change if needed
    const scope = "email profile openid";
    const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=token&scope=${scope}`;
    window.location.href = url;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Call your Django backend API here for login/signup
    console.log(email, password, page);
    navigate("/dashboard"); // For testing, navigate directly
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginBottom: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <BrainIcon />
            <div>
              <h1 style={{ fontSize: "16px", fontWeight: "bold", textTransform: "uppercase" }}>Agentic AI</h1>
              <p style={{ fontSize: "12px", color: isDarkMode ? "#9ca3af" : "#6b7280" }}>Misinformation System</p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "12px" }}>Dark Mode</span>
            <div
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{
                width: "50px",
                height: "26px",
                borderRadius: "9999px",
                padding: "2px",
                display: "flex",
                alignItems: "center",
                backgroundColor: isDarkMode ? "#22d3ee" : "#cbd5e1",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  backgroundColor: "#fff",
                  transform: isDarkMode ? "translateX(24px)" : "translateX(0px)",
                  transition: "all 0.3s",
                }}
              ></div>
            </div>
          </div>
        </div>

        <h2 style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold", marginBottom: "10px" }}>
          {page === "signin" ? "Sign In to Your Account" : "Create an Account"}
        </h2>
        <p style={{ textAlign: "center", fontSize: "14px", marginBottom: "20px" }}>
          Our AI-powered platform helps you discover and combat fake news across multiple platforms.
        </p>

        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} />

          <button type="submit" style={primaryButtonStyle}>
            {page === "signin" ? "Sign In with Email" : "Sign Up with Email"}
          </button>

          <button type="button" style={secondaryButtonStyle} onClick={handleGoogleLogin}>
            <GoogleIcon />
            <span>Sign In with Google</span>
          </button>
        </form>

        <p style={{ marginTop: "20px", textAlign: "center", cursor: "pointer" }}>
          {page === "signin" ? "Need an account? " : "Already have an account? "}
          <span
            onClick={() => setPage(page === "signin" ? "signup" : "signin")}
            style={{ color: "#22d3ee", fontWeight: "bold" }}
          >
            {page === "signin" ? "Sign Up" : "Sign In"}
          </span>
        </p>
      </div>
    </div>
  );
}
