import { useEffect, useState } from "react";
import {
  Gamepad2, Home, Search, Settings, Cloud, FlaskConical,
  ExternalLink, MonitorPlay, Wifi, ChevronRight, Info, X
} from "lucide-react";

type Mode = "official" | "experimental";
const XBOX_PLAY = "https://www.xbox.com/play";

const games = [
  { title: "Browse Xbox Cloud Gaming", genre: "Cloud library", art: "🎮", note: "Open the official catalog to see games available to your account." },
  { title: "Recently played", genre: "Your activity", art: "🕹️", note: "Your recent games can be added here as a local shortlist." },
  { title: "Your favorites", genre: "Personal library", art: "⭐", note: "Save games you want to launch quickly." },
  { title: "Discover", genre: "Explore", art: "🚀", note: "Use the official catalog for current availability and membership requirements." }
];

export default function App() {
  const [mode, setMode] = useState<Mode>("official");
  const [greenlightUrl, setGreenlightUrl] = useState(
    () => localStorage.getItem("webconsole.greenlightUrl") || "http://localhost:9003"
  );
  const [showSettings, setShowSettings] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    localStorage.setItem("webconsole.greenlightUrl", greenlightUrl.trim());
  }, [greenlightUrl]);

  function launchOfficial() {
    // Supported route: navigate the current tab to Microsoft's official player.
    // Microsoft does not provide a public embed SDK for its Cloud Gaming player.
    window.location.assign(XBOX_PLAY);
  }

  function launchExperimental() {
    const url = greenlightUrl.trim();
    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid protocol");
      // Greenlight Web Only must already be running at this address.
      window.location.assign(parsed.toString());
    } catch {
      setNotice("Enter a valid Greenlight server URL, such as http://localhost:9003.");
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Gamepad2 size={23}/></div><span>WEB<span className="green">CONSOLE</span></span></div>
        <nav>
          <button className="nav-item active"><Home size={18}/> Home</button>
          <button className="nav-item" onClick={() => setMode("official")}><Cloud size={18}/> Official mode</button>
          <button className="nav-item" onClick={() => setMode("experimental")}><FlaskConical size={18}/> Experimental mode</button>
          <button className="nav-item" onClick={() => setShowSettings(true)}><Settings size={18}/> Settings</button>
        </nav>
        <div className="sidebar-bottom"><span className="status-dot"/> Local-first launcher</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="crumb">YOUR GAMING SPACE <ChevronRight size={14}/> HOME</div>
          <button className="icon-button" aria-label="Settings" onClick={() => setShowSettings(true)}><Settings size={19}/></button>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"/> YOUR CLOUD GAMING HUB</div>
            <h1>Play your way.<br/><span>Choose your route.</span></h1>
            <p>One dashboard for Microsoft's supported cloud player and an experimental community streaming client.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={launchOfficial}><MonitorPlay size={18}/> Launch official mode</button>
              <button className="secondary-button" onClick={() => setMode("experimental")}><FlaskConical size={17}/> Explore experimental</button>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="controller"><Gamepad2 size={118} strokeWidth={1.1}/></div>
            <div className="art-chip chip-one">CLOUD READY</div>
            <div className="art-chip chip-two">LOW-LATENCY FOCUS</div>
          </div>
        </section>

        <section className="mode-heading">
          <div><div className="eyebrow">SELECT YOUR EXPERIENCE</div><h2>Streaming modes</h2></div>
          <div className="mode-note"><Wifi size={15}/> No gaming server required for official mode</div>
        </section>

        <section className="mode-grid">
          <article className={`mode-card official ${mode === "official" ? "selected" : ""}`}>
            <div className="card-top"><div className="mode-icon"><Cloud size={23}/></div><span className="pill supported">SUPPORTED</span></div>
            <h3>Official Xbox Cloud Gaming</h3>
            <p>Uses Microsoft's own streaming infrastructure, sign-in, and player. The most reliable starting point.</p>
            <ul><li>Microsoft handles game hosting</li><li>No GPU server to rent</li><li>Launches the official player in this tab</li></ul>
            <button className="card-button" onClick={launchOfficial}>Launch official player <ExternalLink size={16}/></button>
          </article>

          <article className={`mode-card experimental ${mode === "experimental" ? "selected" : ""}`}>
            <div className="card-top"><div className="mode-icon"><FlaskConical size={23}/></div><span className="pill testing">EXPERIMENTAL</span></div>
            <h3>Community streaming client</h3>
            <p>Connects to a Greenlight Web Only instance that you operate. This is unofficial and may break.</p>
            <ul><li>Can present a separate browser UI</li><li>Requires a running Greenlight server</li><li>Compatibility and latency must be tested</li></ul>
            <button className="card-button" onClick={() => setShowSettings(true)}>Configure Greenlight <Settings size={16}/></button>
          </article>
        </section>

        <section className="library-section">
          <div className="section-title"><div><div className="eyebrow">YOUR DASHBOARD</div><h2>Quick access</h2></div><button className="text-button" onClick={launchOfficial}>Browse Xbox catalog <ChevronRight size={16}/></button></div>
          <div className="quick-grid">
            {games.map((game) => <button className="quick-card" key={game.title} onClick={() => setNotice(game.note)}>
              <div className="game-art">{game.art}</div><div className="game-meta"><span>{game.genre}</span><strong>{game.title}</strong></div><ChevronRight size={17}/>
            </button>)}
          </div>
        </section>

        <footer><span>WEBCONSOLE <span className="green">BETA</span></span><span>Independent project · Not affiliated with Microsoft or Xbox</span></footer>
      </main>

      {showSettings && <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
        <section className="settings-modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-head"><div><div className="eyebrow">CONFIGURATION</div><h2>Settings</h2></div><button className="icon-button" onClick={() => setShowSettings(false)} aria-label="Close"><X/></button></div>
          <label htmlFor="greenlight-url">Greenlight Web Only server address</label>
          <input id="greenlight-url" value={greenlightUrl} onChange={(e) => setGreenlightUrl(e.target.value)} placeholder="http://localhost:9003"/>
          <p className="help">For a local test on your Mac, use localhost. For an iPad on the same Wi-Fi, use your Mac's private LAN address and the Greenlight server port. Do not expose this service publicly without understanding its authentication and security model.</p>
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => {setShowSettings(false); setMode("experimental");}}>Select experimental mode</button>
            <button className="primary-button" onClick={() => {setShowSettings(false); setNotice("Greenlight address saved on this device.");}}>Save settings</button>
          </div>
        </section>
      </div>}

      {notice && <div className="toast" role="status"><Info size={17}/><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={15}/></button></div>}
    </div>
  );
}
