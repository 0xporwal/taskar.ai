import { useState, useCallback } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');`;

const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    background: #080c14;
    font-family: 'DM Sans', sans-serif;
    color: #e2e8f0;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: #080c14;
    position: relative;
    overflow-x: hidden;
  }

  .noise {
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
  }

  .glow-orb-1 {
    position: fixed;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%);
    top: -200px;
    right: -100px;
    pointer-events: none;
    z-index: 0;
  }

  .glow-orb-2 {
    position: fixed;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%);
    bottom: 100px;
    left: -100px;
    pointer-events: none;
    z-index: 0;
  }

  .container {
    max-width: 680px;
    margin: 0 auto;
    padding: 0 20px;
    position: relative;
    z-index: 1;
  }

  /* HEADER */
  .header {
    padding: 28px 0 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 18px;
    color: #fff;
    letter-spacing: -0.3px;
  }

  .logo-icon {
    width: 34px;
    height: 34px;
    background: #000000;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    border: 1px solid rgba(255,255,255,0.1);
    box-shadow: 0 2px 12px rgba(0,0,0,0.5);
  }

  .logo span {
    color: #6366f1;
  }

  /* HERO */
  .hero {
    text-align: center;
    padding: 52px 0 40px;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(99,102,241,0.12);
    border: 1px solid rgba(99,102,241,0.25);
    color: #a5b4fc;
    font-size: 12px;
    font-weight: 500;
    padding: 5px 12px;
    border-radius: 100px;
    margin-bottom: 24px;
    letter-spacing: 0.3px;
  }

  .badge-dot {
    width: 6px;
    height: 6px;
    background: #6366f1;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  .hero h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(28px, 6vw, 44px);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -1px;
    margin-bottom: 14px;
    color: #fff;
  }

  .hero h1 .accent {
    background: linear-gradient(135deg, #6366f1 0%, #14b8a6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero p {
    font-size: 16px;
    color: #94a3b8;
    max-width: 400px;
    margin: 0 auto 32px;
    line-height: 1.6;
    font-weight: 300;
  }

  .hero-cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: linear-gradient(135deg, #6366f1, #4f46e5);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    padding: 13px 28px;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 0 30px rgba(99,102,241,0.35);
  }

  .hero-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 40px rgba(99,102,241,0.5);
  }

  /* MAIN CARD */
  .card {
    background: rgba(15,20,35,0.8);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 28px;
    margin-bottom: 16px;
    backdrop-filter: blur(20px);
  }

  .section-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: #475569;
    margin-bottom: 10px;
  }

  /* TEXTAREA */
  .textarea-wrapper {
    position: relative;
    margin-bottom: 20px;
  }

  .input-label {
    font-size: 13px;
    color: #64748b;
    margin-bottom: 8px;
    font-weight: 400;
  }

  textarea {
    width: 100%;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    color: #e2e8f0;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    padding: 14px 16px;
    resize: none;
    outline: none;
    transition: border-color 0.2s;
    line-height: 1.6;
  }

  textarea::placeholder { color: #334155; }

  textarea:focus {
    border-color: rgba(99,102,241,0.4);
  }

  /* DROPDOWNS GRID */
  .dropdowns-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
    margin-bottom: 18px;
  }

  @media (max-width: 520px) {
    .dropdowns-grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  .select-wrapper {
    position: relative;
  }

  .select-label {
    font-size: 11px;
    color: #475569;
    margin-bottom: 5px;
    font-weight: 500;
    letter-spacing: 0.3px;
  }

  select {
    width: 100%;
    appearance: none;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 10px;
    color: #cbd5e1;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    padding: 9px 30px 9px 12px;
    cursor: pointer;
    outline: none;
    transition: border-color 0.2s;
  }

  select:focus { border-color: rgba(99,102,241,0.4); }

  .select-arrow {
    position: absolute;
    right: 10px;
    bottom: 10px;
    color: #475569;
    pointer-events: none;
    font-size: 10px;
  }

  /* TOGGLES */
  .toggles-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 22px;
  }

  .toggle-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 8px;
    padding: 7px 12px;
    cursor: pointer;
    transition: all 0.15s;
    font-size: 13px;
    color: #64748b;
    user-select: none;
  }

  .toggle-chip.active {
    background: rgba(99,102,241,0.12);
    border-color: rgba(99,102,241,0.3);
    color: #a5b4fc;
  }

  .toggle-dot {
    width: 14px;
    height: 14px;
    border-radius: 4px;
    border: 1.5px solid currentColor;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 9px;
  }

  /* BUTTONS */
  .buttons-row {
    display: flex;
    gap: 10px;
  }

  .btn-primary {
    flex: 1;
    background: linear-gradient(135deg, #6366f1, #4f46e5);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    padding: 12px 20px;
    border-radius: 11px;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 4px 20px rgba(99,102,241,0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
  }

  .btn-primary:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 25px rgba(99,102,241,0.45);
  }

  .btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .btn-secondary {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    color: #94a3b8;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 400;
    padding: 12px 18px;
    border-radius: 11px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }

  .btn-secondary:hover:not(:disabled) {
    background: rgba(255,255,255,0.07);
    color: #cbd5e1;
  }

  .btn-secondary:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* OUTPUT */
  .output-card {
    background: rgba(15,20,35,0.8);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 16px;
    backdrop-filter: blur(20px);
    transition: all 0.3s;
  }

  .output-header {
    padding: 14px 20px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .output-title {
    font-size: 12px;
    font-weight: 600;
    color: #475569;
    letter-spacing: 0.8px;
    text-transform: uppercase;
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #14b8a6;
    animation: pulse 2s infinite;
  }

  .output-body {
    padding: 22px 22px 10px;
    min-height: 100px;
  }

  .reply-text {
    font-size: 16px;
    line-height: 1.7;
    color: #e2e8f0;
    font-weight: 300;
    white-space: pre-wrap;
  }

  .placeholder-text {
    font-size: 15px;
    color: #2d3748;
    font-style: italic;
    font-weight: 300;
    line-height: 1.7;
  }

  .output-actions {
    padding: 14px 16px 16px;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .copy-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    color: #64748b;
    font-family: 'DM Sans', sans-serif;
    font-size: 12.5px;
    font-weight: 500;
    padding: 8px 14px;
    border-radius: 9px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .copy-btn:hover:not(:disabled) {
    background: rgba(255,255,255,0.08);
    color: #94a3b8;
    border-color: rgba(255,255,255,0.14);
  }

  .copy-btn.discord:hover:not(:disabled) {
    background: rgba(88,101,242,0.12);
    color: #818cf8;
    border-color: rgba(88,101,242,0.25);
  }

  .copy-btn.telegram:hover:not(:disabled) {
    background: rgba(0,136,204,0.1);
    color: #67e8f9;
    border-color: rgba(0,136,204,0.25);
  }

  .copy-btn:disabled { opacity: 0.3; cursor: not-allowed; }

  .copy-btn.copied {
    color: #34d399 !important;
    border-color: rgba(52,211,153,0.3) !important;
    background: rgba(52,211,153,0.08) !important;
  }

  /* LOADING */
  .loading-bar {
    height: 2px;
    background: linear-gradient(90deg, #6366f1, #14b8a6);
    border-radius: 2px;
    animation: loading 1.5s ease-in-out infinite;
    margin-bottom: 16px;
  }

  @keyframes loading {
    0% { transform: scaleX(0); transform-origin: left; }
    50% { transform: scaleX(1); transform-origin: left; }
    51% { transform: scaleX(1); transform-origin: right; }
    100% { transform: scaleX(0); transform-origin: right; }
  }

  .spinner {
    display: inline-block;
    width: 14px;
    height: 14px;
    border: 2px solid rgba(255,255,255,0.2);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  /* FOOTER */
  .footer {
    text-align: center;
    padding: 24px 0 36px;
    color: #1e293b;
    font-size: 12px;
  }

  /* FADE IN */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .fade-in { animation: fadeIn 0.35s ease forwards; }

  /* PLATFORMS */
  .platform-tags {
    display: flex;
    gap: 8px;
    justify-content: center;
    margin-top: 18px;
  }

  .platform-tag {
    font-size: 11px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 6px;
    letter-spacing: 0.3px;
  }

  .platform-tag.discord {
    background: rgba(88,101,242,0.12);
    color: #818cf8;
    border: 1px solid rgba(88,101,242,0.2);
  }

  .platform-tag.telegram {
    background: rgba(0,136,204,0.1);
    color: #67e8f9;
    border: 1px solid rgba(0,136,204,0.2);
  }

  .platform-tag.mobile {
    background: rgba(20,184,166,0.1);
    color: #5eead4;
    border: 1px solid rgba(20,184,166,0.2);
  }
`;

const LANGUAGES = ["English", "Hindi", "Hinglish", "Spanish", "Custom"];
const TONES = ["Casual", "Friendly", "Professional", "Support", "Moderator", "Respectful", "Hype"];
const LENGTHS = ["Very Short", "Short", "Medium"];

export default function QuickReplyAI() {
  const [message, setMessage] = useState("");
  const [language, setLanguage] = useState("English");
  const [tone, setTone] = useState("Casual");
  const [length, setLength] = useState("Short");
  const [noEmojis, setNoEmojis] = useState(false);
  const [plainText, setPlainText] = useState(true);
  const [discordStyle, setDiscordStyle] = useState(false);
  const [telegramStyle, setTelegramStyle] = useState(false);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [error, setError] = useState("");

  const generateReply = useCallback(async (isRegenerate = false) => {
    if (!message.trim()) return;
    setLoading(true);
    setError("");
    if (!isRegenerate) setReply("");

    const platform = discordStyle ? "Discord" : telegramStyle ? "Telegram" : "Mobile chat";
    const emojiRule = noEmojis ? "Do not use any emojis." : "Use emojis sparingly only if natural.";
    const textRule = plainText ? "Plain text only, no markdown." : "";

    const prompt = `You are a chat reply assistant for Discord, Telegram, and mobile conversations.

Generate a reply for the following message.
Message: ${message}
Language: ${language}
Tone: ${tone}
Reply Length: ${length}
Platform: ${platform}

Rules:
- Keep the reply natural and human-like
- ${length === "Very Short" ? "1 sentence only." : length === "Short" ? "1-2 sentences." : "2-3 sentences."}
- ${emojiRule}
- ${textRule}
- No stars, no markdown formatting, no bullet points
- No hashtags, no quotes around the reply
- No explanations, output only the reply text
- Sound like a real person, not an AI
- Make it easy to copy and paste into chat

Output only the reply text, nothing else.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("").trim();
      if (text) {
        setReply(text);
      } else {
        setError("Something went wrong. Try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [message, language, tone, length, noEmojis, plainText, discordStyle, telegramStyle]);

  const copyToClipboard = useCallback(async (text, key, prefix = "") => {
    try {
      await navigator.clipboard.writeText(prefix + text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      const el = document.createElement("textarea");
      el.value = prefix + text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  }, []);

  const scrollToTool = () => {
    document.getElementById("tool-section").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{FONTS}</style>
      <style>{styles}</style>
      <div className="app">
        <div className="noise" />
        <div className="glow-orb-1" />
        <div className="glow-orb-2" />

        <div className="container">
          {/* HEADER */}
          <header className="header">
            <div className="logo">
              <div className="logo-icon">💬</div>
              Quick<span>Reply</span> AI
            </div>
          </header>

          {/* HERO */}
          <section className="hero">
            <div className="badge">
              <div className="badge-dot" />
              Powered by Claude AI
            </div>
            <h1>
              Smart AI Replies for<br />
              <span className="accent">Discord & Telegram</span>
            </h1>
            <p>Generate short, natural replies instantly and copy them with one click.</p>
            <button className="hero-cta" onClick={scrollToTool}>
              ⚡ Generate Reply
            </button>
            <div className="platform-tags">
              <span className="platform-tag discord">Discord</span>
              <span className="platform-tag telegram">Telegram</span>
              <span className="platform-tag mobile">Mobile</span>
            </div>
          </section>

          {/* MAIN TOOL */}
          <section id="tool-section">
            <div className="card">
              <div className="textarea-wrapper">
                <div className="input-label">Paste message you want to reply to</div>
                <textarea
                  rows={4}
                  placeholder="e.g. Is it different from referral? ..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                />
              </div>

              <div className="dropdowns-grid">
                <div className="select-wrapper">
                  <div className="select-label">Language</div>
                  <select value={language} onChange={e => setLanguage(e.target.value)}>
                    {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                  </select>
                  <span className="select-arrow">▾</span>
                </div>
                <div className="select-wrapper">
                  <div className="select-label">Tone</div>
                  <select value={tone} onChange={e => setTone(e.target.value)}>
                    {TONES.map(t => <option key={t}>{t}</option>)}
                  </select>
                  <span className="select-arrow">▾</span>
                </div>
                <div className="select-wrapper">
                  <div className="select-label">Length</div>
                  <select value={length} onChange={e => setLength(e.target.value)}>
                    {LENGTHS.map(l => <option key={l}>{l}</option>)}
                  </select>
                  <span className="select-arrow">▾</span>
                </div>
              </div>

              <div className="toggles-row">
                {[
                  { key: "noEmojis", label: "Remove Emojis", val: noEmojis, set: setNoEmojis },
                  { key: "plain", label: "Plain Text Only", val: plainText, set: setPlainText },
                  { key: "discord", label: "Discord Style", val: discordStyle, set: v => { setDiscordStyle(v); if (v) setTelegramStyle(false); } },
                  { key: "telegram", label: "Telegram Style", val: telegramStyle, set: v => { setTelegramStyle(v); if (v) setDiscordStyle(false); } },
                ].map(({ key, label, val, set }) => (
                  <div
                    key={key}
                    className={`toggle-chip ${val ? "active" : ""}`}
                    onClick={() => set(!val)}
                  >
                    <div className="toggle-dot">{val ? "✓" : ""}</div>
                    {label}
                  </div>
                ))}
              </div>

              <div className="buttons-row">
                <button
                  className="btn-primary"
                  onClick={() => generateReply(false)}
                  disabled={loading || !message.trim()}
                >
                  {loading ? <span className="spinner" /> : "⚡"}
                  {loading ? "Generating..." : "Generate Reply"}
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => generateReply(true)}
                  disabled={loading || !message.trim() || !reply}
                >
                  ↺ Regenerate
                </button>
              </div>
            </div>

            {/* OUTPUT */}
            <div className="output-card">
              <div className="output-header">
                <span className="output-title">Generated Reply</span>
                {reply && <div className="status-dot" />}
              </div>
              {loading && <div className="loading-bar" />}
              <div className="output-body">
                {error ? (
                  <div className="placeholder-text" style={{ color: "#f87171" }}>{error}</div>
                ) : reply ? (
                  <div className="reply-text fade-in">{reply}</div>
                ) : (
                  <div className="placeholder-text">Your reply will appear here...</div>
                )}
              </div>
              <div className="output-actions">
                <button
                  className={`copy-btn ${copiedKey === "plain" ? "copied" : ""}`}
                  onClick={() => copyToClipboard(reply, "plain")}
                  disabled={!reply}
                >
                  {copiedKey === "plain" ? "✓ Copied!" : "⎘ Copy"}
                </button>
                <button
                  className={`copy-btn discord ${copiedKey === "discord" ? "copied" : ""}`}
                  onClick={() => copyToClipboard(reply, "discord")}
                  disabled={!reply}
                >
                  {copiedKey === "discord" ? "✓ Copied!" : "# Copy for Discord"}
                </button>
                <button
                  className={`copy-btn telegram ${copiedKey === "telegram" ? "copied" : ""}`}
                  onClick={() => copyToClipboard(reply, "telegram")}
                  disabled={!reply}
                >
                  {copiedKey === "telegram" ? "✓ Copied!" : "✈ Copy for Telegram"}
                </button>
              </div>
            </div>
          </section>

          <footer className="footer">
            QuickReply AI — fast, human-like replies for every chat
          </footer>
        </div>
      </div>
    </>
  );
}
