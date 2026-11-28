import React, { useState } from "react";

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

export default function App() {
  const [active, setActive] = useState("Live View");
  const [showHelp, setShowHelp] = useState(false);
  return <main className="shell">
    <header className="topbar">
      <div className="brand"><div className="brandmark">g</div><div><strong>gCMOB Web</strong><small>Cross-device camera client</small></div></div>
      <button className="outline" onClick={() => setShowHelp(v => !v)}>Connection help</button>
    </header>
    <section className="welcome">
      <div><p className="eyebrow">WEB CLIENT FOUNDATION</p><h1>Monitor your devices<br/><span>from your browser.</span></h1>
      <p className="sub">A responsive starting point for the gCMOB web experience.</p></div>
      <div className="status"><i/> Web interface online <small>Camera service not connected</small></div>
    </section>
    {showHelp && <aside className="notice"><strong>Camera integration is not connected yet.</strong><p>Browser access to IP cameras requires a supported vendor web SDK/API or a compatible streaming gateway. This interface does not yet connect to your CCTV device. Do not enter camera passwords until a secure authentication flow is implemented.</p></aside>}
    <div className="section-head"><div><p className="eyebrow">WORKSPACE</p><h2>Control centre</h2></div><span className="muted">Choose a module</span></div>
    <nav className="modules">{modules.map(([name,desc,tag])=><button key={name} className={active===name?"module selected":"module"} onClick={()=>setActive(name)}><span className="tag">{tag}</span><strong>{name}</strong><small>{desc}</small></button>)}</nav>
    <section className="workspace">
      <div className="workspace-title"><div><p className="eyebrow">SELECTED MODULE</p><h2>{active}</h2></div><span className="pill">Integration pending</span></div>
      <div className="empty"><div className="camera-icon">▣</div><h3>{active === "Live View" ? "No camera stream connected" : active + " is not connected yet"}</h3><p>The web interface is ready for the next integration stage. Actual camera functions will be enabled only after the original device protocol or vendor-supported web interface is verified.</p><button className="primary" onClick={()=>setShowHelp(true)}>View camera requirements</button></div>
    </section>
    <footer>gCMOB Web · Responsive browser interface · Camera integration pending</footer>
  </main>;
}