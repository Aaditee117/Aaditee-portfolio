import "dotenv/config";
import cors from "cors";
import express from "express";
import geoip from "geoip-lite";
import { google } from "googleapis";
import UAParser from "ua-parser-js";

const { GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, SHEET_ID, ALLOWED_ORIGINS = "", PORT = 3000 } = process.env;
const required = [GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, SHEET_ID];
if (required.some((value) => !value)) throw new Error("Missing Google Sheets analytics configuration. See server/.env.example.");

const permittedEvents = new Set(["page_view", "session_end", "project_click", "resume_download", "contact_click", "location_share"]);
const analyticsSheetTitle = "Site Analytics";
const overviewSheetTitle = "Overview";
const analyticsHeaders = [
  "Timestamp (IST)", "Session ID", "Visitor IP Address", "Location", "Accuracy (meters)",
  "Event", "Page / Action", "Device", "Browser", "Operating System", "Screen Resolution", "Language", "Visitor Timezone", "Referrer", "Visitor Type", "Connection Type",
  "Touch Support", "Color Depth", "Platform",
];
const istFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
});
function formatIstTimestamp(date = new Date()) {
  const parts = Object.fromEntries(istFormatter.formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second} IST`;
}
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
let analyticsSetupPromise;

async function ensureAnalyticsSheets() {
  if (!analyticsSetupPromise) {
    analyticsSetupPromise = (async () => {
      const spreadsheetId = SHEET_ID.trim();
      let { data } = await sheets.spreadsheets.get({ spreadsheetId });
      const existingTitles = new Set((data.sheets || []).map(({ properties }) => properties.title));
      const addRequests = [];
      if (!existingTitles.has(analyticsSheetTitle)) addRequests.push({ addSheet: { properties: { title: analyticsSheetTitle, gridProperties: { frozenRowCount: 1 } } } });
      if (!existingTitles.has(overviewSheetTitle)) addRequests.push({ addSheet: { properties: { title: overviewSheetTitle, gridProperties: { frozenRowCount: 4 } } } });
      if (addRequests.length) {
        await sheets.spreadsheets.batchUpdate({ spreadsheetId, requestBody: { requests: addRequests } });
      }
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: { requests: [{ updateSpreadsheetProperties: { properties: { timeZone: "Asia/Kolkata" }, fields: "timeZone" } }] },
      });

      const { data: previousAnalytics } = await sheets.spreadsheets.values.get({ spreadsheetId, range: `'${analyticsSheetTitle}'!A1:S` });
      const existingLocationHeader = previousAnalytics.values?.[0]?.[3] || "";
      const oldLayout = existingLocationHeader === "Event";
      const accuracyWithoutLocation = existingLocationHeader === "Visitor Location Accuracy (meters)" || existingLocationHeader === "Accuracy (meters)";
      if ((oldLayout || accuracyWithoutLocation) && previousAnalytics.values.length > 1) {
        const shiftedRows = previousAnalytics.values.slice(1).map((row) => oldLayout
          ? [...row.slice(0, 3), "", "", ...row.slice(3, 17)]
          : [...row.slice(0, 3), "", ...row.slice(3, 18)]);
        await sheets.spreadsheets.values.update({
          spreadsheetId, range: `'${analyticsSheetTitle}'!A2:S`, valueInputOption: "RAW",
          requestBody: { values: shiftedRows },
        });
      }
      await sheets.spreadsheets.values.update({
        spreadsheetId, range: `'${analyticsSheetTitle}'!A1:S1`, valueInputOption: "RAW",
        requestBody: { values: [analyticsHeaders] },
      });
      const overviewRows = [
        ["Portfolio Analytics"],
        ["Event timestamps use Indian Standard Time (IST)."],
        [],
        ["Metric", "Count"],
        ["Total events", `=COUNTA('${analyticsSheetTitle}'!B2:B)`],
        ["Page views", `=COUNTIF('${analyticsSheetTitle}'!F2:F,"page_view")`],
        ["Project clicks", `=COUNTIF('${analyticsSheetTitle}'!F2:F,"project_click")`],
        ["Resume downloads", `=COUNTIF('${analyticsSheetTitle}'!F2:F,"resume_download")`],
        ["Contact clicks", `=COUNTIF('${analyticsSheetTitle}'!F2:F,"contact_click")`],
        [],
        ["Most viewed pages"],
        [`=QUERY('${analyticsSheetTitle}'!F2:G,"select G,count(G) where F='page_view' and G is not null group by G order by count(G) desc label G 'Page', count(G) 'Views'",0)`],
        [],
        ["Most clicked projects"],
        [`=QUERY('${analyticsSheetTitle}'!F2:G,"select G,count(G) where F='project_click' and G is not null group by G order by count(G) desc label G 'Project', count(G) 'Clicks'",0)`],
      ];
      await sheets.spreadsheets.values.update({
        spreadsheetId, range: `'${overviewSheetTitle}'!A1:D15`, valueInputOption: "USER_ENTERED",
        requestBody: { values: overviewRows },
      });

      data = (await sheets.spreadsheets.get({ spreadsheetId })).data;
      const sheetIds = Object.fromEntries((data.sheets || []).map(({ properties }) => [properties.title, properties.sheetId]));
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: { requests: [
          { repeatCell: { range: { sheetId: sheetIds[analyticsSheetTitle], startRowIndex: 0, endRowIndex: 1 }, cell: { userEnteredFormat: { backgroundColor: { red: 0.16, green: 0.24, blue: 0.32 }, textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } }, verticalAlignment: "MIDDLE" } }, fields: "userEnteredFormat(backgroundColor,textFormat,verticalAlignment)" } },
          { repeatCell: { range: { sheetId: sheetIds[overviewSheetTitle], startRowIndex: 0, endRowIndex: 1 }, cell: { userEnteredFormat: { textFormat: { bold: true, fontSize: 16 } } }, fields: "userEnteredFormat.textFormat" } },
          { repeatCell: { range: { sheetId: sheetIds[overviewSheetTitle], startRowIndex: 3, endRowIndex: 4 }, cell: { userEnteredFormat: { backgroundColor: { red: 0.16, green: 0.24, blue: 0.32 }, textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } } } }, fields: "userEnteredFormat(backgroundColor,textFormat)" } },
        ] },
      });

      const { data: currentAnalytics } = await sheets.spreadsheets.values.get({ spreadsheetId, range: `'${analyticsSheetTitle}'!A2:S` });
      const locationBackfill = (currentAnalytics.values || []).flatMap((row, index) => {
        const city = cityFromIp(row[2]);
        return city && !row[3] ? [{ range: `'${analyticsSheetTitle}'!D${index + 2}`, values: [[city]] }] : [];
      });
      if (locationBackfill.length) {
        await sheets.spreadsheets.values.batchUpdate({ spreadsheetId, requestBody: { valueInputOption: "RAW", data: locationBackfill } });
      }
      if (!currentAnalytics.values?.length) {
        const { data: legacy } = await sheets.spreadsheets.values.get({ spreadsheetId, range: "Sheet1!A:AC" });
        const migrated = [];
        for (const cells of legacy.values || []) {
          const records = [];
          if (cells[0] && cells[1]) records.push(cells.slice(0, 16));
          if (!cells[0] && cells[13] && cells[14]) records.push(cells.slice(13, 29));
          for (const record of records) {
            const [timestamp, sessionId, eventType, detail, device, browser, os, screenResolution, language, visitorTimezone, referrer, visitorType, connectionType, touchSupport, colorDepth, platform] = record;
            if (!sessionId || String(sessionId).startsWith("codex-") || !permittedEvents.has(eventType)) continue;
            const parsedTimestamp = new Date(timestamp);
            migrated.push([formatIstTimestamp(Number.isNaN(parsedTimestamp.getTime()) ? new Date() : parsedTimestamp), sessionId, "", "", "", eventType, detail || "", device || "", browser || "", os || "", screenResolution || "", language || "", visitorTimezone || "", referrer || "", visitorType || "", connectionType || "", touchSupport || "", colorDepth || "", platform || ""]);
          }
        }
        if (migrated.length) {
          await sheets.spreadsheets.values.append({ spreadsheetId, range: `'${analyticsSheetTitle}'!A:A`, valueInputOption: "RAW", insertDataOption: "INSERT_ROWS", requestBody: { values: migrated } });
        }
      }
    })();
  }
  try {
    await analyticsSetupPromise;
  } catch (error) {
    analyticsSetupPromise = null;
    throw error;
  }
}

function clientIp(request) {
  return request.headers["x-forwarded-for"]?.split(",")[0].trim() || request.socket.remoteAddress || "unknown";
}

function cityFromIp(ip) {
  const result = geoip.lookup(ip);
  if (!result) return "";
  const country = result.country ? new Intl.DisplayNames(["en"], { type: "region" }).of(result.country) : "";
  return [result.city, result.region, country].filter(Boolean).join(", ");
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

  const { sessionId, eventType, detail = "", screenResolution = "", language = "", timezone = "", referrer = "", visitorType = "", connectionType = "", touchSupport = "", colorDepth = "", platform = "", location = "", locationAccuracyMeters = "" } = request.body || {};
  if (!sessionId || !permittedEvents.has(eventType)) return response.status(400).json({ error: "Invalid analytics event" });

  const { device, browser, os } = requestDetails(request);
  const ipCity = cityFromIp(ip);
  const preciseLocation = eventType === "location_share" && typeof location === "string" && location.length <= 80 ? location : "";
  const validLocation = [ipCity, preciseLocation].filter(Boolean).join(" · ");
  const validAccuracy = eventType === "location_share" && Number.isFinite(Number(locationAccuracyMeters)) ? Math.max(0, Math.round(Number(locationAccuracyMeters))) : "";
  const row = [formatIstTimestamp(), sessionId, ip, validLocation, validAccuracy, eventType, detail, device, browser, os, screenResolution, language, timezone, referrer, visitorType, connectionType, touchSupport, colorDepth, platform];
  try {
    await ensureAnalyticsSheets();
    // Anchor table detection to the timestamp column; blank optional fields must not shift the row right.
    await sheets.spreadsheets.values.append({ spreadsheetId: SHEET_ID.trim(), range: `'${analyticsSheetTitle}'!A:A`, valueInputOption: "RAW", insertDataOption: "INSERT_ROWS", requestBody: { values: [row] } });
    console.info(`Analytics event stored: ${eventType}${detail ? ` (${detail})` : ""}`);
    response.status(202).json({ accepted: true });
  } catch (error) {
    console.error("Analytics write failed", error.message);
    response.status(500).json({ error: "Analytics storage unavailable" });
  }
});

app.listen(PORT, () => {
  console.log(`Analytics tracker listening on ${PORT}`);
  ensureAnalyticsSheets()
    .then(() => console.info("Analytics spreadsheet prepared with IST tabs"))
    .catch((error) => console.error("Analytics spreadsheet setup failed", error.message));
});
