import React from "react";
import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import App from "./App.jsx";
import "./styles.css";

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function SetupNotice() {
  return <main className="auth-shell"><section className="auth-card">
    <div className="brandmark auth-mark">g</div>
    <p className="eyebrow">AUTHENTICATION SETUP</p>
    <h1>Connect your gCMOB account</h1>
    <p>Clerk is integrated, but the website login is not active until you add your Clerk publishable key in the Vercel environment variables.</p>
    <p className="auth-hint">Add <code>VITE_CLERK_PUBLISHABLE_KEY</code> to Vercel, then redeploy. Never add a Clerk secret key to this frontend.</p>
  </section></main>;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {publishableKey
      ? <ClerkProvider publishableKey={publishableKey}><App /></ClerkProvider>
      : <SetupNotice />}
  </React.StrictMode>
);
