import { useState } from "react";

function App() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const analyze = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    setResult("");

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms }),
      });
      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      setResult("Something went wrong. Make sure the backend is running!");
    }

    setLoading(false);
  };

  const colors = {
    background: darkMode ? "#3a3a3a" : "#ffffff",
    card: darkMode ? "#232323" : "white",
    title: darkMode ? "#d4d4d4" : "#3b3b3b",
    text: darkMode ? "#e7e7e7" : "#333",
    subtext: darkMode ? "#aaa" : "#888",
    label: darkMode ? "#ccc" : "#444",
    border: darkMode ? "#7e7e7e" : "#e0e0e0",
    focusBorder: darkMode ? "#696969" : "#6d6d6d",
    textarea: darkMode ? "#0c0c0c" : "white",
    button: darkMode ? "#9c9c9c" : "#1c1c1c",
    buttonText: darkMode ? "#1f1f1f" : "white",
    buttonDisabled: darkMode ? "#2d2d2d" : "#2d2d2d",
    resultBg: darkMode ? "#131313" : "#f7f7f7",
    resultBorder: darkMode ? "#4b4b4b" : "#b2b2b2",
    disclaimer: darkMode ? "#fff3cd" : "#fff3cd",
    disclaimerBorder: darkMode ? "#ffc107" : "#ffc107",
    disclaimerText: darkMode ? "#856404" : "#856404",
    settingsBg: darkMode ? "#232323" : "#f9f9f9",
    settingsBorder: darkMode ? "#8f8f8f" : "#e0e0e0",
    iconColor: darkMode ? "#aaa" : "#888",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: colors.background,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Trebuchet MS', sans-serif",
      padding: "20px",
      transition: "all 0.3s"
    }}>
      <div style={{
        background: colors.card,
        borderRadius: "20px",
        padding: "40px",
        maxWidth: "680px",
        width: "100%",
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        position: "relative",
        transition: "all 0.3s"
      }}>

        {/* Settings Icon */}
        <div style={{ position: "absolute", top: "20px", right: "20px" }}>
          <button
            onClick={() => setShowSettings(!showSettings)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px",
              borderRadius: "8px",
              color: colors.iconColor,
              fontSize: "20px",
              lineHeight: 1
            }}
            title="Settings"
          >
            &#9881;
          </button>

          {/* Settings Dropdown */}
          {showSettings && (
            <div style={{
              position: "absolute",
              right: 0,
              top: "36px",
              background: colors.settingsBg,
              border: `1px solid ${colors.settingsBorder}`,
              borderRadius: "12px",
              padding: "16px",
              width: "200px",
              boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
              zIndex: 10
            }}>
              <p style={{ margin: "0 0 12px 0", fontWeight: "600", color: colors.label, fontSize: "13px" }}>
                Settings
              </p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: "14px", color: colors.text }}>Dark Mode</span>
                <div
                  onClick={() => setDarkMode(!darkMode)}
                  style={{
                    width: "42px",
                    height: "24px",
                    borderRadius: "12px",
                    backgroundColor: darkMode ? colors.button : "#ccc",
                    cursor: "pointer",
                    position: "relative",
                    transition: "background 0.3s"
                  }}
                >
                  <div style={{
                    position: "absolute",
                    top: "3px",
                    left: darkMode ? "21px" : "3px",
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    backgroundColor: "white",
                    transition: "left 0.3s"
                  }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1 style={{ color: colors.title, margin: "0 0 8px 0", fontSize: "28px" }}>
            Nutrient Deficiency Checker
          </h1>
          <p style={{ color: colors.subtext, margin: 0, fontSize: "15px" }}>
            Describe your symptoms and discover possible nutrient deficiencies
          </p>
        </div>

        {/* Input */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", color: colors.label, fontWeight: "600", marginBottom: "8px", fontSize: "14px" }}>
            What symptoms are you experiencing?
          </label>
          <textarea
            rows={5}
            style={{
              width: "100%",
              padding: "14px",
              fontSize: "15px",
              borderRadius: "12px",
              border: `2px solid ${colors.border}`,
              outline: "none",
              resize: "vertical",
              boxSizing: "border-box",
              backgroundColor: colors.textarea,
              color: colors.text,
              transition: "all 0.3s"
            }}
            onFocus={e => e.target.style.border = `2px solid ${colors.focusBorder}`}
            onBlur={e => e.target.style.border = `2px solid ${colors.border}`}
            placeholder="Hello! Welcome to the Nutrient Deficiency Checker :) Type something to get started..."
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          onClick={analyze}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: loading ? colors.buttonDisabled : colors.button,
            color: colors.buttonText,
            border: "none",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "background 0.2s",
            letterSpacing: "0.3px"
          }}
        >
          {loading ? "Analyzing your symptoms..." : "Analyze Symptoms"}
        </button>

        {/* Results */}
        {result && (
          <div style={{
            marginTop: "28px",
            padding: "24px",
            backgroundColor: colors.resultBg,
            borderRadius: "14px",
            border: `1px solid ${colors.resultBorder}`,
            transition: "all 0.3s"
          }}>
            <h2 style={{ color: colors.title, margin: "0 0 16px 0", fontSize: "18px" }}>
              Analysis Results
            </h2>
            <p style={{
              color: colors.text,
              lineHeight: "1.7",
              margin: "0 0 16px 0",
              whiteSpace: "pre-wrap",
              fontSize: "15px"
            }}>
              {result}
            </p>
            <div style={{
              backgroundColor: colors.disclaimer,
              border: `1px solid ${colors.disclaimerBorder}`,
              borderRadius: "8px",
              padding: "10px 14px",
              fontSize: "13px",
              color: colors.disclaimerText
            }}>
              <strong>Disclaimer:</strong> This is not medical advice. Please consult a qualified doctor for proper diagnosis and treatment.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;