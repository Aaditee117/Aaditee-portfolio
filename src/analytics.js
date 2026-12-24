const analyticsUrl = (import.meta.env.VITE_ANALYTICS_URL || "").trim().replace(/\/+$/, "");

const startedAt = Date.now();

function sessionId() {
  const key = "aaditee-portfolio-session";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(key, id);
  }
  return id;
}

function visitorType() {
  const key = "aaditee-portfolio-visited";
  const type = localStorage.getItem(key) ? "returning" : "new";
  localStorage.setItem(key, "1");
  return type;
}

function send(eventType, detail = "", extra = {}) {
  if (!analyticsUrl || typeof window === "undefined") return;

  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const payload = JSON.stringify({
    sessionId: sessionId(),
    eventType,
    detail,
    ...extra,
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    referrer: document.referrer || "direct",
    visitorType: visitorType(),
    connectionType: connection?.effectiveType || "",
    touchSupport: navigator.maxTouchPoints > 0 ? "Yes" : "No",
    colorDepth: `${window.screen.colorDepth}-bit`,
    platform: navigator.userAgentData?.platform || navigator.platform || "",
  });

  const endpoint = `${analyticsUrl}/api/track`;
  try {
    if (eventType === "session_end" && navigator.sendBeacon?.(endpoint, new Blob([payload], { type: "application/json" }))) return;
    fetch(endpoint, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch((error) => console.error("Portfolio analytics request failed", error));
  } catch {
    // Analytics must never interfere with portfolio use.
  }
}

export const trackPageView = (path = window.location.pathname) => send("page_view", path);
export const trackProjectClick = (project) => send("project_click", project);
export const trackResumeDownload = () => send("resume_download");
export const trackContactClick = (channel) => send("contact_click", channel);
export const trackSessionEnd = () => send("session_end", `${Math.round((Date.now() - startedAt) / 1000)}s`);
export function requestLocationShare() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Location is not available in this browser."));
      return;
    }
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      send("location_share", "visitor opted in", {
        location: `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`,
        locationAccuracyMeters: Math.round(coords.accuracy),
      });
      resolve();
    }, reject, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
  });
}

if (typeof window !== "undefined") window.addEventListener("pagehide", trackSessionEnd);
