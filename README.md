# gCMOB Web

Responsive browser-client foundation for a CP PLUS CP-UVR-0401E1V-I DVR.

## Current status

The app includes a responsive dashboard and a **local DVR web-console launcher**. The launcher opens the DVR's own HTTP/HTTPS login page in a new tab using an IP/hostname and web port supplied by the user. It does not collect or store DVR credentials.

This is not yet a full browser replacement for gCMOB. Live video inside this dashboard, playback, PTZ, alarms, audio, exports, and device management still require implementation and real-device verification.

## Device capabilities

The CP-UVR-0401E1V-I product specifications list RTSP, ONVIF Profiles T/S/G, CGI and SDK, plus browser support for Chrome, Safari, Edge and Firefox. Actual behavior depends on DVR firmware and configuration.

## Required architecture for full browser integration

A browser cannot directly consume an RTSP stream in a normal HTML video element, and a Vercel-hosted frontend cannot directly reach a DVR on a private home/office LAN. A secure architecture will need one of:

- An official CP PLUS browser SDK/API, if the vendor provides one for this model/firmware; or
- A trusted local gateway on the same LAN that authenticates to the DVR, handles RTSP/ONVIF/CGI as supported, and exposes browser-compatible streams and controls over an authenticated encrypted connection.

Do not expose the DVR directly to the public internet. Do not put camera usernames, passwords, tokens, or private stream URLs in frontend code, browser storage, or public repository files. Use an authenticated gateway and secure secret storage. Only connect devices you are authorized to administer.

## First connection check

1. Connect the phone/computer and DVR to the same local network.
2. Find the DVR's LAN IP address in its network settings or the router's connected-device list.
3. Enter that IP address and the configured web port in the dashboard's **Open DVR web console** panel.
4. Sign in only on the DVR's own trusted login page. If the page does not load, check local network reachability and the configured HTTP/HTTPS port.

## Development

```bash
npm install
npm run dev
npm run build
```

## Vercel

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Next steps

1. Verify the DVR's built-in web login on the user's local network and record firmware version.
2. Confirm CP PLUS SDK/API availability for this exact model and firmware.
3. Build and secure the local streaming/control gateway.
4. Integrate live view, playback, PTZ, alarms, audio, and recordings against the real DVR.
5. Test across mobile and desktop browsers and document unsupported functions.
