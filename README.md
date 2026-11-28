# gCMOB Web

Responsive web-client foundation intended to become a browser-accessible companion to the uploaded Android application.

## Current status

This repository currently contains the responsive React/Vite interface shell only. It is **not yet a functional replacement** for the Android app. Camera/device connectivity, live streaming, playback, PTZ, alarms, audio, exports, and account/device management still require implementation and verification.

## Critical camera integration work

Before implementing CCTV connectivity, identify and validate the original app's supported vendor SDK/API and transport protocol. Browser clients cannot directly use Android native SDKs. Depending on vendor support, the web architecture may require:
- an official browser-compatible SDK/API, or
- a secure backend/streaming gateway that bridges the supported camera protocol to browser-playable media.

Do not expose device credentials, tokens, or private camera endpoints in client-side code or public repository files. Use server-side environment variables and an authenticated backend. Only connect cameras/devices the operator is authorized to access.

## Development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Designed for Vercel with the default Vite build command `npm run build` and output directory `dist`.

## Next steps

1. Inspect the original APK manifest, SDK/package dependencies, and bundled documentation.
2. Identify vendor-supported web integration options.
3. Implement secure authentication and device onboarding.
4. Implement each module against real devices and test on desktop and mobile browsers.
5. Document unsupported platform/device combinations transparently.
