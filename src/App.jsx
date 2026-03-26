import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Nunito:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a1a;
    --bg-mid: #12122a;
    --bg-card: #1a1a35;
    --neon-blue: #00d4ff;
    --neon-pink: #ff006e;
    --neon-yellow: #ffd60a;
    --neon-green: #00ff88;
    --purple: #7b2fff;
    --text: #e8e8ff;
    --text-muted: #8888aa;
    --border: rgba(0,212,255,0.2);
    --glow-blue: rgba(0,212,255,0.15);
    --glow-pink: rgba(255,0,110,0.15);
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Nunito', sans-serif;
    min-height: 100vh;
    background-image:
      radial-gradient(ellipse at 20% 20%, rgba(123,47,255,0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 80%, rgba(0,212,255,0.06) 0%, transparent 50%);
  }

  /* Scanline effect */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.03) 2px,
      rgba(0,0,0,0.03) 4px
    );
    pointer-events: none;
    z-index: 1000;
  }

  .app {
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 24px 100px;
  }

  .header {
    text-align: center;
    margin-bottom: 48px;
  }

  .header-pixel {
    font-family: 'Press Start 2P', monospace;
    font-size: 10px;
    color: var(--neon-green);
    letter-spacing: 0.1em;
    margin-bottom: 16px;
    animation: blink 1.5s step-end infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  .title {
    font-family: 'Press Start 2P', monospace;
    font-size: clamp(16px, 3vw, 28px);
    line-height: 1.6;
    color: var(--neon-blue);
    text-shadow: 0 0 20px rgba(0,212,255,0.5), 0 0 40px rgba(0,212,255,0.3);
    margin-bottom: 12px;
  }

  .title span { color: var(--neon-pink); text-shadow: 0 0 20px rgba(255,0,110,0.5); }

  .subtitle {
    font-size: 14px;
    color: var(--text-muted);
    font-weight: 600;
    letter-spacing: 0.05em;
  }

  /* Mode selector */
  .mode-selector {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 32px;
  }

  .mode-card {
    background: var(--bg-card);
    border: 2px solid var(--border);
    border-radius: 12px;
    padding: 24px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .mode-card::before {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .mode-card.generate::before { background: var(--glow-pink); }
  .mode-card.organize::before { background: var(--glow-blue); }

  .mode-card:hover::before, .mode-card.active::before { opacity: 1; }

  .mode-card.active.generate { border-color: var(--neon-pink); box-shadow: 0 0 20px rgba(255,0,110,0.2); }
  .mode-card.active.organize { border-color: var(--neon-blue); box-shadow: 0 0 20px rgba(0,212,255,0.2); }

  .mode-icon { font-size: 36px; margin-bottom: 10px; }

  .mode-title {
    font-family: 'Press Start 2P', monospace;
    font-size: 10px;
    color: var(--text);
    margin-bottom: 8px;
    line-height: 1.6;
  }

  .mode-card.active.generate .mode-title { color: var(--neon-pink); }
  .mode-card.active.organize .mode-title { color: var(--neon-blue); }

  .mode-desc { font-size: 12px; color: var(--text-muted); line-height: 1.6; }

  /* Form panel */
  .panel {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 32px;
    margin-bottom: 20px;
    position: relative;
    overflow: hidden;
  }

  .panel::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(to right, var(--neon-pink), var(--neon-blue), var(--neon-green));
  }

  .panel-title {
    font-family: 'Press Start 2P', monospace;
    font-size: 9px;
    color: var(--neon-yellow);
    margin-bottom: 24px;
    letter-spacing: 0.08em;
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .form-group.full { grid-column: 1 / -1; }

  label {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--neon-blue);
  }

  input, textarea, select {
    background: var(--bg-mid);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 12px 14px;
    font-family: 'Nunito', sans-serif;
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    outline: none;
    transition: all 0.2s;
    width: 100%;
  }

  input:focus, textarea:focus, select:focus {
    border-color: var(--neon-blue);
    box-shadow: 0 0 0 2px rgba(0,212,255,0.15), 0 0 12px rgba(0,212,255,0.1);
  }

  input::placeholder, textarea::placeholder { color: rgba(136,136,170,0.5); }
  textarea { resize: vertical; min-height: 80px; line-height: 1.6; }
  select option { background: var(--bg-card); }

  .hint {
    font-size: 11px;
    color: var(--text-muted);
    font-weight: 600;
  }

  /* Generate button */
  .generate-btn {
    width: 100%;
    background: linear-gradient(135deg, var(--neon-pink) 0%, var(--purple) 100%);
    border: none;
    border-radius: 10px;
    padding: 18px 32px;
    color: white;
    font-family: 'Press Start 2P', monospace;
    font-size: 12px;
    cursor: pointer;
    letter-spacing: 0.06em;
    transition: all 0.22s;
    position: relative;
    overflow: hidden;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  }

  .generate-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .generate-btn:hover::after { opacity: 1; }
  .generate-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(255,0,110,0.4), 0 0 60px rgba(123,47,255,0.2); }
  .generate-btn:active { transform: translateY(0); }
  .generate-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; box-shadow: none; }

  /* Loading */
  .loading-panel {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 60px 40px;
    text-align: center;
  }

  .loading-title {
    font-family: 'Press Start 2P', monospace;
    font-size: 12px;
    color: var(--neon-green);
    margin-bottom: 20px;
    animation: pulse 1s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  .loading-bar-wrap {
    width: 300px;
    height: 16px;
    background: var(--bg-mid);
    border: 2px solid var(--neon-green);
    border-radius: 4px;
    margin: 0 auto 16px;
    overflow: hidden;
    position: relative;
  }

  .loading-bar {
    height: 100%;
    background: var(--neon-green);
    box-shadow: 0 0 10px var(--neon-green);
    animation: loadFill 2s ease-in-out infinite;
  }

  @keyframes loadFill {
    0% { width: 0%; }
    50% { width: 80%; }
    100% { width: 100%; }
  }

  .loading-sub {
    font-size: 12px;
    color: var(--text-muted);
    font-weight: 600;
  }

  /* GDD Output */
  .gdd-container {
    animation: fadeIn 0.4s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .gdd-header {
    background: linear-gradient(135deg, var(--bg-card) 0%, rgba(123,47,255,0.2) 100%);
    border: 2px solid var(--neon-pink);
    border-radius: 12px 12px 0 0;
    padding: 32px 36px;
    box-shadow: 0 0 30px rgba(255,0,110,0.15);
    position: relative;
    overflow: hidden;
  }

  .gdd-header::after {
    content: 'GDD v1.0';
    position: absolute;
    top: 16px;
    right: 20px;
    font-family: 'Press Start 2P', monospace;
    font-size: 8px;
    color: rgba(255,0,110,0.4);
  }

  .gdd-game-title {
    font-family: 'Press Start 2P', monospace;
    font-size: clamp(14px, 3vw, 22px);
    color: var(--neon-yellow);
    text-shadow: 0 0 20px rgba(255,214,10,0.4);
    margin-bottom: 12px;
    line-height: 1.5;
  }

  .gdd-tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .gdd-tag {
    font-family: 'Press Start 2P', monospace;
    font-size: 7px;
    padding: 6px 10px;
    border-radius: 4px;
    letter-spacing: 0.06em;
  }

  .gdd-tag.genre { background: rgba(0,212,255,0.15); color: var(--neon-blue); border: 1px solid rgba(0,212,255,0.3); }
  .gdd-tag.style { background: rgba(0,255,136,0.1); color: var(--neon-green); border: 1px solid rgba(0,255,136,0.3); }
  .gdd-tag.platform { background: rgba(255,214,10,0.1); color: var(--neon-yellow); border: 1px solid rgba(255,214,10,0.3); }

  .gdd-body {
    background: var(--bg-card);
    border: 2px solid var(--neon-pink);
    border-top: none;
    border-radius: 0 0 12px 12px;
    padding: 0 36px 36px;
  }

  .gdd-section {
    padding: 24px 0;
    border-bottom: 1px solid rgba(0,212,255,0.1);
  }

  .gdd-section:last-child { border-bottom: none; }

  .gdd-section-label {
    font-family: 'Press Start 2P', monospace;
    font-size: 8px;
    color: var(--neon-blue);
    letter-spacing: 0.1em;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .gdd-section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(0,212,255,0.2);
  }

  .gdd-section-content {
    font-size: 14px;
    color: var(--text);
    line-height: 1.75;
    font-weight: 600;
  }

  .gdd-mechanic-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .gdd-mechanic {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    background: var(--bg-mid);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 12px 14px;
  }

  .mechanic-bullet {
    font-family: 'Press Start 2P', monospace;
    font-size: 8px;
    color: var(--neon-pink);
    flex-shrink: 0;
    margin-top: 3px;
  }

  .mechanic-text { font-size: 13px; color: var(--text); font-weight: 600; line-height: 1.6; }

  .gdd-two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  .gdd-mini-card {
    background: var(--bg-mid);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 14px;
  }

  .gdd-mini-label {
    font-family: 'Press Start 2P', monospace;
    font-size: 7px;
    color: var(--neon-green);
    margin-bottom: 8px;
    letter-spacing: 0.08em;
  }

  .gdd-mini-content {
    font-size: 13px;
    color: var(--text);
    font-weight: 600;
    line-height: 1.6;
  }

  .prototype-section {
    background: linear-gradient(135deg, rgba(255,214,10,0.05) 0%, rgba(0,255,136,0.05) 100%);
    border: 1px dashed rgba(255,214,10,0.3);
    border-radius: 10px;
    padding: 20px;
    margin-top: 16px;
  }

  .prototype-title {
    font-family: 'Press Start 2P', monospace;
    font-size: 8px;
    color: var(--neon-yellow);
    margin-bottom: 12px;
    letter-spacing: 0.08em;
  }

  .prototype-items {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .prototype-item {
    font-size: 13px;
    color: var(--text-muted);
    font-weight: 600;
    padding-left: 16px;
    position: relative;
    line-height: 1.5;
  }

  .prototype-item::before {
    content: '▶';
    position: absolute;
    left: 0;
    color: var(--neon-yellow);
    font-size: 8px;
    top: 3px;
  }

  /* Action bar */
  .action-bar {
    display: flex;
    gap: 12px;
    margin-top: 24px;
  }

  .btn-reset {
    flex: 1;
    background: none;
    border: 2px solid var(--border);
    border-radius: 10px;
    padding: 14px 20px;
    color: var(--text-muted);
    font-family: 'Press Start 2P', monospace;
    font-size: 8px;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.06em;
  }

  .btn-reset:hover { border-color: var(--neon-blue); color: var(--neon-blue); }

  .btn-print {
    flex: 2;
    background: linear-gradient(135deg, var(--neon-blue) 0%, var(--neon-green) 100%);
    border: none;
    border-radius: 10px;
    padding: 14px 20px;
    color: var(--bg);
    font-family: 'Press Start 2P', monospace;
    font-size: 8px;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.06em;
    font-weight: 700;
  }

  .btn-print:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,212,255,0.3); }

  .error-msg {
    background: rgba(255,0,110,0.1);
    border: 1px solid rgba(255,0,110,0.3);
    border-radius: 8px;
    padding: 14px 18px;
    color: var(--neon-pink);
    font-size: 13px;
    font-weight: 600;
    margin-top: 12px;
  }

  /* Print styles */
  @media print {
    body { background: white !important; color: black !important; }
    body::before { display: none; }
    .app { padding: 0; max-width: 100%; }
    .mode-selector, .panel, .action-bar, .header { display: none !important; }
    .gdd-container { display: block; }
    .gdd-header { background: white !important; border: 2px solid black !important; box-shadow: none !important; }
    .gdd-header::after { display: none; }
    .gdd-game-title { color: black !important; text-shadow: none !important; font-size: 18px !important; }
    .gdd-tag { border: 1px solid black !important; color: black !important; background: #eee !important; }
    .gdd-body { background: white !important; border: 2px solid black !important; border-top: none !important; }
    .gdd-section-label { color: black !important; font-size: 9px !important; }
    .gdd-section-label::after { background: black !important; }
    .gdd-section-content, .mechanic-text, .gdd-mini-content, .prototype-item { color: black !important; }
    .gdd-mechanic, .gdd-mini-card { background: #f5f5f5 !important; border: 1px solid #ccc !important; }
    .mechanic-bullet { color: black !important; }
    .gdd-mini-label, .prototype-title, .gdd-section-label { color: black !important; }
    .prototype-section { background: #f9f9f9 !important; border: 1px dashed #999 !important; }
    .prototype-item::before { color: black !important; }
  }

  @media (max-width: 600px) {
    .mode-selector { grid-template-columns: 1fr; }
    .form-grid { grid-template-columns: 1fr; }
    .gdd-header, .gdd-body { padding-left: 20px; padding-right: 20px; }
    .gdd-two-col { grid-template-columns: 1fr; }
    .action-bar { flex-direction: column; }
  }
`;

const GENRES = ["Action / Platformer", "Puzzle", "RPG / Adventure", "Strategy", "Horror / Survival", "Racing", "Simulation", "Fighting", "Stealth", "Tower Defense", "Roguelike", "Visual Novel", "Other"];
const ART_STYLES = ["Pixel Art", "Cartoon / Cel-shaded", "Realistic", "Minimalist", "Hand-drawn", "Retro 8-bit", "Low Poly 3D", "Isometric", "Anime", "Abstract"];

export default function GDDGenerator() {
  const [mode, setMode] = useState(null);
  const [form, setForm] = useState({
    title: "", inspiredBy: "", genre: "", setting: "", mechanic: "", playerGoal: "", artStyle: "",
    extraIdeas: ""
  });
  const [loading, setLoading] = useState(false);
  const [gdd, setGdd] = useState(null);
  const [error, setError] = useState(null);

  const update = (f, v) => setForm(p => ({ ...p, [f]: v }));

  const isValid = mode && (
    mode === "generate"
      ? form.inspiredBy || form.genre
      : form.title && form.mechanic && form.playerGoal
  );

  const buildPrompt = () => {
    if (mode === "generate") {
      return `You are a game design expert helping high school students brainstorm original game ideas.

Student inputs:
- Games they love / are inspired by: ${form.inspiredBy || "not specified"}
- Preferred genre: ${form.genre || "any"}
- Setting ideas: ${form.setting || "any"}
- Mechanic ideas: ${form.mechanic || "surprise me"}
- Player goal ideas: ${form.playerGoal || "surprise me"}
- Art style preference: ${form.artStyle || "any"}
- Other ideas: ${form.extraIdeas || "none"}

Generate a creative, original one-page Game Design Document for a game a high school student could prototype with paper and cards. Make it exciting, specific, and achievable. The game should feel unique — not just a clone of what they listed.

Return ONLY valid JSON (no markdown):
{
  "gameTitle": "Creative game title",
  "tagline": "One punchy sentence describing the game",
  "genre": "genre",
  "artStyle": "art style",
  "platform": "Paper prototype / Tabletop",
  "concept": "2-3 sentence game concept — what makes this game special",
  "playerGoal": "What the player is trying to do/achieve",
  "coreMechanics": ["Mechanic 1 description", "Mechanic 2 description", "Mechanic 3 description"],
  "setting": "2 sentences describing the world/setting",
  "playerCharacter": "Who the player plays as",
  "winCondition": "How does the player win?",
  "loseCondition": "How does the player lose or fail?",
  "uniqueTwist": "The one thing that makes this game different from everything else",
  "prototypeComponents": ["Component or material needed 1", "Component 2", "Component 3", "Component 4"],
  "inspiredBy": "Brief note on how it connects to their inspirations without copying them"
}`;
    } else {
      return `You are a game design expert helping high school students organize their game ideas into a professional one-page GDD.

Student's ideas:
- Game title: ${form.title}
- Inspired by: ${form.inspiredBy || "not specified"}
- Genre: ${form.genre || "not specified"}
- Setting: ${form.setting || "not specified"}
- Core mechanic idea: ${form.mechanic}
- Player goal: ${form.playerGoal}
- Art style: ${form.artStyle || "not specified"}
- Additional ideas: ${form.extraIdeas || "none"}

Organize and expand these ideas into a polished one-page GDD. Fill in missing sections thoughtfully based on what they've shared. Make it feel complete and professional while staying true to their vision.

Return ONLY valid JSON (no markdown):
{
  "gameTitle": "${form.title}",
  "tagline": "One punchy sentence describing the game",
  "genre": "genre based on their input",
  "artStyle": "art style based on their input",
  "platform": "Paper prototype / Tabletop",
  "concept": "2-3 sentence game concept expanding on their ideas",
  "playerGoal": "Polished version of their goal",
  "coreMechanics": ["Expanded mechanic 1", "Expanded mechanic 2", "Mechanic 3 inferred from their ideas"],
  "setting": "2 sentences expanding on their setting",
  "playerCharacter": "Who the player plays as",
  "winCondition": "Clear win condition",
  "loseCondition": "Clear lose/fail condition",
  "uniqueTwist": "What makes their concept stand out",
  "prototypeComponents": ["What they'd need to prototype this with paper/cards"],
  "inspiredBy": "How their inspirations connect to their design"
}`;
    }
  };

  const generate = async () => {
    setError(null);
    setGdd(null);
    setLoading(true);
    try {
      const response = await fetch("/api/generate-outline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: buildPrompt() }],
        }),
      });
      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      setGdd(JSON.parse(clean));
    } catch (err) {
      setError("Something went wrong! Check your inputs and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="header-pixel">▶ READY PLAYER ONE ◀</div>
          <h1 className="title">GAME DESIGN<br /><span>DOC</span> GENERATOR</h1>
          <p className="subtitle">Build your one-page GDD for Community Day 🎮</p>
        </div>

        {!gdd && (
          <>
            <div className="mode-selector">
              <div className={`mode-card generate ${mode === "generate" ? "active" : ""}`} onClick={() => setMode("generate")}>
                <div className="mode-icon">🎲</div>
                <div className="mode-title">GENERATE MY IDEA</div>
                <div className="mode-desc">Tell me what games you love and I'll create a brand new game concept for you</div>
              </div>
              <div className={`mode-card organize ${mode === "organize" ? "active" : ""}`} onClick={() => setMode("organize")}>
                <div className="mode-icon">📋</div>
                <div className="mode-title">I HAVE IDEAS</div>
                <div className="mode-desc">Already have a concept? I'll organize your ideas into a polished GDD</div>
              </div>
            </div>

            {mode && (
              <div className="panel">
                <div className="panel-title">
                  {mode === "generate" ? "▶ TELL ME ABOUT YOU" : "▶ YOUR GAME IDEAS"}
                </div>
                <div className="form-grid">
                  {mode === "organize" && (
                    <div className="form-group full">
                      <label>Game Title *</label>
                      <input value={form.title} onChange={e => update("title", e.target.value)} placeholder="What's your game called?" />
                    </div>
                  )}

                  <div className="form-group full">
                    <label>Games You're Inspired By {mode === "generate" ? "*" : ""}</label>
                    <input value={form.inspiredBy} onChange={e => update("inspiredBy", e.target.value)} placeholder="e.g. Minecraft, Celeste, Among Us, Stardew Valley..." />
                    <span className="hint">List games you love — this helps shape your unique idea</span>
                  </div>

                  <div className="form-group">
                    <label>Genre</label>
                    <select value={form.genre} onChange={e => update("genre", e.target.value)}>
                      <option value="">Surprise me!</option>
                      {GENRES.map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Art Style</label>
                    <select value={form.artStyle} onChange={e => update("artStyle", e.target.value)}>
                      <option value="">Any style</option>
                      {ART_STYLES.map(a => <option key={a}>{a}</option>)}
                    </select>
                  </div>

                  <div className="form-group full">
                    <label>Setting / World</label>
                    <input value={form.setting} onChange={e => update("setting", e.target.value)} placeholder="e.g. Haunted school, space station, medieval kingdom, underwater city..." />
                  </div>

                  <div className="form-group full">
                    <label>Core Mechanic Idea {mode === "organize" ? "*" : ""}</label>
                    <textarea value={form.mechanic} onChange={e => update("mechanic", e.target.value)} placeholder={mode === "generate" ? "Any mechanic ideas? e.g. time travel, card building, stealth... or leave blank!" : "How does your game actually work? What does the player DO?"} />
                  </div>

                  <div className="form-group full">
                    <label>Player Goal {mode === "organize" ? "*" : ""}</label>
                    <input value={form.playerGoal} onChange={e => update("playerGoal", e.target.value)} placeholder={mode === "generate" ? "What should the player be trying to do? Or leave blank!" : "What is the player trying to achieve?"} />
                  </div>

                  <div className="form-group full">
                    <label>Any Other Ideas?</label>
                    <textarea value={form.extraIdeas} onChange={e => update("extraIdeas", e.target.value)} placeholder="Anything else — characters, special features, vibes, random thoughts..." rows={3} />
                  </div>
                </div>

                <button className="generate-btn" onClick={generate} disabled={!isValid || loading}>
                  {mode === "generate" ? "▶ GENERATE MY GAME ◀" : "▶ BUILD MY GDD ◀"}
                </button>
                {error && <div className="error-msg">{error}</div>}
              </div>
            )}
          </>
        )}

        {loading && (
          <div className="loading-panel">
            <div className="loading-title">GENERATING...</div>
            <div className="loading-bar-wrap"><div className="loading-bar" /></div>
            <div className="loading-sub">Designing your game world... ✨</div>
          </div>
        )}

        {gdd && !loading && (
          <div className="gdd-container">
            <div className="gdd-header">
              <div className="gdd-game-title">{gdd.gameTitle}</div>
              <div style={{ fontSize: "14px", color: "rgba(232,232,255,0.7)", marginBottom: "14px", fontWeight: 600, fontStyle: "italic" }}>"{gdd.tagline}"</div>
              <div className="gdd-tags">
                <span className="gdd-tag genre">{gdd.genre}</span>
                <span className="gdd-tag style">{gdd.artStyle}</span>
                <span className="gdd-tag platform">{gdd.platform}</span>
              </div>
            </div>

            <div className="gdd-body">
              <div className="gdd-section">
                <div className="gdd-section-label">CONCEPT</div>
                <div className="gdd-section-content">{gdd.concept}</div>
              </div>

              <div className="gdd-section">
                <div className="gdd-section-label">PLAYER + GOAL</div>
                <div className="gdd-two-col">
                  <div className="gdd-mini-card">
                    <div className="gdd-mini-label">YOU PLAY AS</div>
                    <div className="gdd-mini-content">{gdd.playerCharacter}</div>
                  </div>
                  <div className="gdd-mini-card">
                    <div className="gdd-mini-label">YOUR GOAL</div>
                    <div className="gdd-mini-content">{gdd.playerGoal}</div>
                  </div>
                </div>
              </div>

              <div className="gdd-section">
                <div className="gdd-section-label">CORE MECHANICS</div>
                <div className="gdd-mechanic-list">
                  {gdd.coreMechanics?.map((m, i) => (
                    <div key={i} className="gdd-mechanic">
                      <div className="mechanic-bullet">▶</div>
                      <div className="mechanic-text">{m}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="gdd-section">
                <div className="gdd-section-label">SETTING</div>
                <div className="gdd-section-content">{gdd.setting}</div>
              </div>

              <div className="gdd-section">
                <div className="gdd-section-label">WIN + LOSE</div>
                <div className="gdd-two-col">
                  <div className="gdd-mini-card">
                    <div className="gdd-mini-label">WIN CONDITION ✅</div>
                    <div className="gdd-mini-content">{gdd.winCondition}</div>
                  </div>
                  <div className="gdd-mini-card">
                    <div className="gdd-mini-label">LOSE CONDITION ❌</div>
                    <div className="gdd-mini-content">{gdd.loseCondition}</div>
                  </div>
                </div>
              </div>

              <div className="gdd-section">
                <div className="gdd-section-label">THE UNIQUE TWIST</div>
                <div className="gdd-section-content" style={{ color: "var(--neon-yellow)", fontWeight: 700 }}>{gdd.uniqueTwist}</div>
              </div>

              {gdd.inspiredBy && (
                <div className="gdd-section">
                  <div className="gdd-section-label">DESIGN NOTES</div>
                  <div className="gdd-section-content" style={{ color: "var(--text-muted)" }}>{gdd.inspiredBy}</div>
                </div>
              )}

              <div className="gdd-section">
                <div className="gdd-section-label">PAPER PROTOTYPE</div>
                <div className="prototype-section">
                  <div className="prototype-title">🎲 WHAT YOU'LL NEED TO BUILD THIS</div>
                  <div className="prototype-items">
                    {gdd.prototypeComponents?.map((c, i) => (
                      <div key={i} className="prototype-item">{c}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="action-bar">
              <button className="btn-reset" onClick={() => { setGdd(null); setForm({ title:"",inspiredBy:"",genre:"",setting:"",mechanic:"",playerGoal:"",artStyle:"",extraIdeas:"" }); setMode(null); }}>
                ← NEW GAME
              </button>
              <button className="btn-print" onClick={() => window.print()}>
                🖨️ PRINT GDD
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}