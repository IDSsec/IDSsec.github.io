// Retake the README screenshots in docs/screenshots/.
//
//   npm run dev                      (in another terminal)
//   node scripts/screenshots.mjs     (needs Chrome or Edge installed; Node 22+)
//
// Options (environment variables):
//   BASE_URL   site to capture            default http://localhost:3000
//   CHROME     path to a Chromium browser default: looked up in the usual places
// The admin pages are captured only when ADMIN_PASSWORD is set (it is read from .env if present).

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = path.join(process.cwd(), "docs", "screenshots");
const WIDTH = 1280;
const PORT = 9333;

function findBrowser() {
  const candidates = [
    process.env.CHROME,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error("No Chrome or Edge found. Set CHROME to the browser's path.");
  return found;
}

function adminPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  const envFile = path.join(process.cwd(), ".env");
  if (!existsSync(envFile)) return undefined;
  const line = readFileSync(envFile, "utf8").split(/\r?\n/).find((l) => /^\s*ADMIN_PASSWORD\s*=/.test(l));
  return line?.split("=").slice(1).join("=").trim().replace(/^["']|["']$/g, "");
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Minimal Chrome DevTools Protocol client over the built-in WebSocket. */
async function connect() {
  let info;
  for (let i = 0; i < 50 && !info; i++) {
    try {
      info = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
    } catch {
      await sleep(200);
    }
  }
  if (!info) throw new Error("The browser did not start.");
  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  let id = 0;
  const pending = new Map();
  const waiters = [];
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method) {
      for (const w of [...waiters]) {
        if (w.method === msg.method && w.sessionId === msg.sessionId) {
          waiters.splice(waiters.indexOf(w), 1);
          w.resolve(msg.params);
        }
      }
    }
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  const once = (method, sessionId) => new Promise((resolve) => waiters.push({ method, sessionId, resolve }));
  return { send, once, close: () => ws.close() };
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const profile = mkdtempSync(path.join(tmpdir(), "idsec-shots-"));
  const browser = spawn(
    findBrowser(),
    ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "--no-first-run", "about:blank"],
    { stdio: "ignore" },
  );

  try {
    const cdp = await connect();
    const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
    const page = (method, params) => cdp.send(method, params, sessionId);
    await page("Page.enable");
    await page("Runtime.enable");
    await page("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: 900, deviceScaleFactor: 1, mobile: false });
    // No hover glow or motion in the stills.
    await page("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    // Keep the Next.js dev-tools badge out of the pictures when capturing a dev server.
    await page("Page.addScriptToEvaluateOnNewDocument", {
      source: `addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = "nextjs-portal{display:none!important}"; document.head.append(s); });`,
    });

    const evaluate = (expression) => page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });

    async function goto(route) {
      const loaded = cdp.once("Page.loadEventFired", sessionId);
      await page("Page.navigate", { url: BASE + route });
      await loaded;
      // Wait for fonts, then scroll through the page so lazy images load (without touching the DOM React owns).
      await evaluate(`(async () => {
        await document.fonts.ready;
        const step = window.innerHeight;
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
        await Promise.all([...document.images].map((i) => i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })));
        await new Promise((r) => setTimeout(r, 400));
      })()`);
    }

    async function shot(name) {
      const { cssContentSize } = await page("Page.getLayoutMetrics");
      const { data } = await page("Page.captureScreenshot", {
        format: "jpeg",
        quality: 86,
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width: WIDTH, height: Math.ceil(cssContentSize.height), scale: 1 },
      });
      writeFileSync(path.join(OUT, `${name}.jpg`), Buffer.from(data, "base64"));
      console.log(`saved docs/screenshots/${name}.jpg`);
    }

    const publicPages = [
      ["/", "home"],
      ["/projects", "projects"],
      ["/publications", "publications"],
      ["/people", "people"],
      ["/join", "join"],
    ];
    for (const [route, name] of publicPages) {
      await goto(route);
      await shot(name);
    }

    // Dark theme: the site reads the saved choice from localStorage before first paint.
    await evaluate(`localStorage.setItem("theme", "dark")`);
    await goto("/");
    await shot("home-dark");
    await evaluate(`localStorage.removeItem("theme")`);

    await goto("/admin/login");
    await shot("admin-login");

    const password = adminPassword();
    if (!password) {
      console.log("ADMIN_PASSWORD not set — skipped admin-list and admin-form.");
    } else {
      const login = await evaluate(
        `fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: ${JSON.stringify(password)} }) }).then((r) => r.ok)`,
      );
      if (!login.result.value) {
        console.log("Admin login failed — skipped admin-list and admin-form.");
      } else {
        await goto("/admin");
        await shot("admin-list");
        await goto("/admin/people/new");
        await shot("admin-form");
        await evaluate(`fetch("/api/auth/logout", { method: "POST" })`);
      }
    }
    cdp.close();
  } finally {
    browser.kill();
    await sleep(500);
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
    } catch {
      // The browser can keep a file locked for a moment on Windows; the temp profile is harmless to leave behind.
    }
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
