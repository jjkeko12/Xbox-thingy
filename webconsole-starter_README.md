# WebConsole starter

A two-mode Xbox Cloud Gaming launcher PWA.

## Important limitations

- **Official mode:** navigates the current tab to `https://www.xbox.com/play`. Microsoft does not provide a public supported SDK to embed its Cloud Gaming player inside this PWA. This starter deliberately does not iframe, proxy, or reverse-engineer Microsoft's player.
- **Experimental mode:** navigates to a Greenlight Web Only instance that you operate. It is an unofficial community client. The PWA does not implement Xbox authentication or the streaming protocol itself.
- **OpenXCloud:** a separate native macOS/Linux client, not a browser module. See https://github.com/shyim/openxcloud.

## Requirements

- Node.js 20 or newer
- npm
- macOS Sequoia Intel is sufficient for building this React/Vite frontend.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy free static frontend

1. Create a GitHub repository and push this folder.
2. In Cloudflare Pages, create a project connected to that repository.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Build output directory: `dist`.
6. Deploy.

This static PWA does not need a database or backend.

## Experimental Greenlight setup

The Greenlight Web Only fork's README describes a Docker-based web UI. Review its source, security posture, current compatibility, and license before using it:

https://github.com/pccr10001/greenlight-webonly

For a first test, keep the service bound to your Mac / private home network. Do not expose its port publicly, do not put Microsoft tokens in the PWA, and do not share logs containing credentials.

The default PWA setting is `http://localhost:9003`. That address works only when the browser and Greenlight server are on the same device. For an iPad, set the address to the Mac's private LAN address, e.g. `http://192.168.1.25:9003`, after confirming the server is listening on the LAN and your firewall permits it. Use the actual address assigned to your Mac.

Some browsers block mixed-content or insecure HTTP access from an HTTPS-hosted PWA. For iPad testing, a secure HTTPS Greenlight endpoint may be needed. Do not solve this by exposing an unauthenticated server to the public internet.

## OpenXCloud on the Mac

OpenXCloud is independent native software, not integrated into this PWA:
https://github.com/shyim/openxcloud

Its README currently describes building from source and lists macOS as its primary development platform. Check current issues and compatibility before relying on it.

## Suggested development sequence

1. Run the PWA locally and test the dashboard.
2. Test Official Mode and confirm the same-tab Xbox player navigation works.
3. Test Greenlight Web Only locally on the Mac before attempting iPad access.
4. Compare stream stability, controller behavior, and latency against the official player.
5. Only then deploy the static dashboard to Cloudflare Pages.
6. Keep all authentication and streaming credentials within the trusted client/server implementation; never store them in this PWA's localStorage.

## Security and project scope

This project is an independent launcher, not affiliated with Microsoft or Xbox. Use your own eligible account and comply with the services' terms. Do not attempt to bypass subscriptions, regional restrictions, authentication, or access controls.
