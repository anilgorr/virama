// Netlify serverless function — fetches Airbnb iCal and returns blocked date ranges.
// Netlify CDN caches the response for 1 hour (s-maxage=3600), so Airbnb is
// called at most once per hour per CDN edge node.

exports.handler = async function () {
  const icalUrl = process.env.AIRBNB_ICAL_URL;

  if (!icalUrl) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: true, message: "AIRBNB_ICAL_URL not set" }),
    };
  }

  try {
    const res = await fetch(icalUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();

    const ranges = [];
    const lines = text.split(/\r?\n/);
    let inEvent = false;
    let dtstart = null;
    let dtend = null;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (line === "BEGIN:VEVENT") {
        inEvent = true;
        dtstart = null;
        dtend = null;
      } else if (line === "END:VEVENT") {
        if (inEvent && dtstart && dtend) {
          ranges.push({ start: parseDate(dtstart), end: parseDate(dtend) });
        }
        inEvent = false;
      } else if (inEvent) {
        if (line.startsWith("DTSTART")) dtstart = line.split(":").pop() || null;
        else if (line.startsWith("DTEND")) dtend = line.split(":").pop() || null;
      }
    }

    console.log(`[Availability] Found ${ranges.length} blocked date ranges`);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
        "Netlify-CDN-Cache-Control": "public, max-age=3600, durable",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ ranges }),
    };
  } catch (err) {
    console.error(`[Availability] Error: ${err.message}`);
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: true, message: err.message }),
    };
  }
};

function parseDate(raw) {
  const d = raw.replace(/[^0-9]/g, "").slice(0, 8);
  return `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
}
