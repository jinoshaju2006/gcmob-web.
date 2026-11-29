import React, { useState } from "react";
import { SignIn, SignUp, UserButton, useAuth } from "@clerk/react";

const modules = [
  ["Live View", "Live camera channels and multi-camera layouts", "LIVE"],
  ["Playback", "Search and review recorded footage", "PLAY"],
  ["Devices", "Add devices and manage connection status", "DEV"],
  ["PTZ Control", "Pan, tilt, zoom and preset controls", "PTZ"],
  ["Alarms", "Events, motion alerts and notifications", "ALARM"],
  ["Recordings", "Snapshots, clips and exported files", "FILES"],
  ["Audio", "Two-way audio and channel audio controls", "AUDIO"],
  ["Settings", "Account, device and application preferences", "SET"]
];

function Dashboard() {
  const [active, setActive] = useState("Live View");
  const [showHelp, setShowHelp] = useState(false);
  const [host, setHost] = useState("");
  const [port, setPort] = useState("80");
  const [protocol, setProtocol] = useState("http");
  const [consoleError, setConsoleError] = useState("");

  function openDvrConsole(event) {
    event.preventDefault();
    setConsoleError("");
    const cleanHost = host.trim().replace(/^https?:\/\//i, "").replace(/\/$/, "");
    if (!cleanHost || /[\s/@?#]/.test(cleanHost)) {
      setConsoleError("Enter the DVR's local IP address or hostname.");
      return;
    }
    const portNumber = Number(port);
    if (!Number.isInteger(portNumber) || portNumber < 1 || portNumber > 65535) {
      setConsoleError("Enter a valid web port from 1 to 65535.");
      return;
    }
    const url = new URL(protocol + "://" + cleanHost);
    if (portNumber !== (protocol === "https" ? 443 : 80)) url.port = String(portNumber);
    const opened = window.open(url.toString(), "_blank", "noopener,noreferrer");
    if (!opened) setConsoleError("Your browser blocked the new tab. Allow pop-ups for this site and try again.");
  }

  return <main className="shell">
    <header className="topbar">
      <div className="brand"><div className="brandmark">g</div><div><strong>gCMOB Web</strong><small>CP PLUS DVR · Browser client</small></div></div>
      <div className="top-actions"><button className="outline" onClick={() => setShowHelp(v => !v)}>Connection help</button><UserButton /></div>
    </header>
    <section className="welcome">
      <div><p className="eyebrow">CP PLUS DEVICE PROFILE</p><h1>Monitor your devices<br/><span>from your browser.</span></h1>
      <p className="sub">Configured for CP-UVR-0401E1V-I · 4-channel DVR</p></div>
      <div className="status"><i/> Web interface online <small>DVR stream integration in progress</small></div>
    </section>
    {showHelp && <aside className="notice"><strong>How this connection works</strong><p>Use the DVR's local web interface from a browser on the same network to verify device access. This opens the DVR login page in a separate tab; it does not send your password to this website. Live video inside this dashboard still needs a secure local streaming gateway or a vendor-supported browser SDK/API.</p></aside>}
    <section className="connect-panel">
      <div className="workspace-title"><div><p className="eyebrow">FIRST CONNECTION CHECK</p><h2>Open DVR web console</h2></div><span className="pill">Local network</span></div>
      <p className="connect-copy">Enter the DVR's LAN IP address and web port. Find its IP in your router's connected-device list or the DVR network settings. Your phone/computer must be on the same network.</p>
      <form className="connect-form" onSubmit={openDvrConsole}>
        <label>Protocol<select value={protocol} onChange={e => setProtocol(e.target.value)}><option value="http">HTTP</option><option value="https">HTTPS</option></select></label>
        <label className="host-field">DVR IP address / hostname<input value={host} onChange={e => setHost(e.target.value)} placeholder="e.g. 192.168.1.108" autoComplete="off" inputMode="url"/></label>
        <label className="port-field">Web port<input value={port} onChange={e => setPort(e.target.value)} inputMode="numeric" placeholder="80"/></label>
        <button className="primary open-console" type="submit">Open DVR login</button>
      </form>
      {consoleError && <p className="form-error" role="alert">{consoleError}</p>}
      <p className="security-note">Do not enter your DVR username or password here. Sign in only on the DVR's own trusted login page. Do not expose the DVR directly to the public internet.</p>
    </section>
    <div className="section-head"><div><p className="eyebrow">WORKSPACE</p><h2>Control centre</h2></div><span className="muted">Choose a module</span></div>
    <nav className="modules">{modules.map(([name,desc,tag])=><button key={name} className={active===name?"module selected":"module"} onClick={()=>setActive(name)}><span className="tag">{tag}</span><strong>{name}</strong><small>{desc}</small></button>)}</nav>
    <section className="workspace">
      <div className="workspace-title"><div><p className="eyebrow">SELECTED MODULE</p><h2>{active}</h2></div><span className="pill">Gateway integration pending</span></div>
      <div className="empty"><div className="camera-icon">▣</div><h3>{active === "Live View" ? "No camera stream connected" : active + " is not connected yet"}</h3><p>The DVR model supports RTSP, ONVIF and CGI. To show video and control cameras inside this page, the next stage must connect a secure gateway to the DVR and translate its streams/API into browser-compatible services.</p><button className="primary" onClick={()=>setShowHelp(true)}>View connection requirements</button></div>
    </section>
    <footer>gCMOB Web · CP-UVR-0401E1V-I · Browser interface · Streaming gateway pending</footer>
  </main>;
}


function App() {
  const { isLoaded, isSignedIn } = useAuth();
  const [mode, setMode] = useState("sign-in");

  if (!isLoaded) return <main className="auth-shell"><section className="auth-card"><p>Loading secure session…</p></section></main>;
  if (!isSignedIn) return <main className="auth-shell">
    <section className="auth-card">
      <div className="brandmark auth-mark">g</div>
      <p className="eyebrow">CP PLUS · SECURE ACCESS</p>
      <h1>Welcome to gCMOB Web</h1>
      <p className="auth-subtitle">Sign in to access your camera workspace from your devices.</p>
      <div className="auth-tabs">
        <button className={mode === "sign-in" ? "auth-tab active" : "auth-tab"} onClick={() => setMode("sign-in")}>Sign in</button>
        <button className={mode === "sign-up" ? "auth-tab active" : "auth-tab"} onClick={() => setMode("sign-up")}>Create account</button>
      </div>
      {mode === "sign-in" ? <SignIn routing="hash" signUpUrl="#/sign-up" /> : <SignUp routing="hash" signInUrl="#/sign-in" />}
      <p className="auth-footnote">Sessions are managed by Clerk. Google sign-in appears when Google is enabled in your Clerk account.</p>
    </section>
  </main>;
  return <Dashboard />;
}

export default App;
