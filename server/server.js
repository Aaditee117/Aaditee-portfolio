import "dotenv/config";
import cors from "cors";
import express from "express";
import { google } from "googleapis";
import UAParser from "ua-parser-js";

const { GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, SHEET_ID, ALLOWED_ORIGINS = "", PORT = 3000 } = process.env;
const required = [GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, SHEET_ID];
if (required.some((value) => !value)) throw new Error("Missing Google Sheets analytics configuration. See server/.env.example.");

const permittedEvents = new Set(["page_view", "session_end", "project_click", "resume_download", "contact_click"]);
const allowedOrigins = new Set([
  "https://portfolio-t53b.vercel.app",
  ...ALLOWED_ORIGINS.split(",").map((value) => value.trim().replace(/\/+$/, "")).filter(Boolean),
]);
function isAllowedOrigin(origin) {
  if (!origin) return true;
  const normalized = origin.trim().replace(/\/+$/, "");
  if (allowedOrigins.has(normalized)) return true;

  try {
    const { hostname, protocol } = new URL(normalized);
    return protocol === "https:" && hostname.startsWith("portfolio-t53b-") && hostname.endsWith("-aditee2.vercel.app");
  } catch {
    return false;
  }
}
const privateKey = GOOGLE_PRIVATE_KEY.trim().replace(/^['"]|['"]$/g, "").replace(/\\n/g, "\n");
const auth = new google.auth.JWT(GOOGLE_SERVICE_ACCOUNT_EMAIL.trim(), null, privateKey, ["https://www.googleapis.com/auth/spreadsheets"]);
const sheets = google.sheets({ version: "v4", auth });
const buckets = new Map();

function clientIp(request) {
  return request.headers["x-forwarded-for"]?.split(",")[0].trim() || request.socket.remoteAddress || "unknown";
}

function rateLimited(ip) {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.until < now) {
    buckets.set(ip, { count: 1, until: now + 60_000 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > 60;
}

function requestDetails(request) {
  const parser = new UAParser(request.headers["user-agent"] || "");
  const device = parser.getDevice().type || "desktop";
  const browser = [parser.getBrowser().name, parser.getBrowser().version].filter(Boolean).join(" ") || "Unknown";
  const os = [parser.getOS().name, parser.getOS().version].filter(Boolean).join(" ") || "Unknown";
  return { device, browser, os };
}

const app = express();
app.use(cors({ origin(origin, done) {
  if (isAllowedOrigin(origin)) return done(null, true);
  console.warn(`Rejected analytics origin: ${origin || "none"}`);
  return done(null, false);
}, methods: ["POST", "GET"] }));
app.use(express.json({ limit: "32kb" }));

app.get("/health", (_request, response) => response.json({ status: "ok" }));
app.post("/api/track", async (request, response) => {
  const ip = clientIp(request);
  if (rateLimited(ip)) return response.status(429).json({ error: "Rate limit exceeded" });

  const { sessionId, eventType, detail = "", screenResolution = "", language = "", timezone = "", referrer = "", visitorType = "", connectionType = "", touchSupport = "", colorDepth = "", platform = "" } = request.body || {};
  if (!sessionId || !permittedEvents.has(eventType)) return response.status(400).json({ error: "Invalid analytics event" });

  const { device, browser, os } = requestDetails(request);
  const row = [new Date().toISOString(), sessionId, eventType, detail, device, browser, os, screenResolution, language, timezone, referrer, visitorType, connectionType, touchSupport, colorDepth, platform];
  try {
    // Anchor table detection to the timestamp column; blank optional fields must not shift the row right.
    await sheets.spreadsheets.values.append({ spreadsheetId: SHEET_ID.trim(), range: "Sheet1!A:A", valueInputOption: "USER_ENTERED", insertDataOption: "INSERT_ROWS", requestBody: { values: [row] } });
    console.info(`Analytics event stored: ${eventType}${detail ? ` (${detail})` : ""}`);
    response.status(202).json({ accepted: true });
  } catch (error) {
    console.error("Analytics write failed", error.message);
    response.status(500).json({ error: "Analytics storage unavailable" });
  }
});

app.listen(PORT, () => console.log(`Analytics tracker listening on ${PORT}`));
