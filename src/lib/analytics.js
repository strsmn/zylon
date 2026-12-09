/**
 * GA4 server analytics — fetches the last 30 days of activeUsers/screenPageViews
 * from the Google Analytics Data API using a service account, with the RS256
 * JWT signed via WebCrypto (no google-auth-sdk dependency needed on Workers).
 *
 * RECOVERED from deployed module `analytics-B-PKidlq.js`, rewritten clean.
 * Server action registered as `f34b89fd6160#getAnalyticsData`.
 *
 * Original path: src/lib/analytics.ts
 *
 * Required secrets (see .env.example / docs/DEPLOYMENT.md):
 *   GOOGLE_ANALYTICS_PROPERTY_ID  GA4 property id, e.g. "123456789"
 *   GOOGLE_CLIENT_EMAIL           service-account email
 *   GOOGLE_PRIVATE_KEY            PEM private key, \n-escaped
 */
"use server";

const JWT_TIMEOUT_SECONDS = 3600;

/** Parse a PKCS#8 PEM private key into a WebCrypto signing key. */
async function importPrivateKey(pem) {
  const preamble = "-----BEGIN PRIVATE KEY-----";
  if (!pem.includes(preamble)) {
    throw new Error("Invalid private key format");
  }
  const b64 = pem
    .substring(pem.indexOf(preamble) + preamble.length, pem.indexOf("-----END PRIVATE KEY-----"))
    .replace(/\s/g, "");
  const der = atob(b64);
  const keyBytes = new ArrayBuffer(der.length);
  const bytes = new Uint8Array(keyBytes);
  for (let i = 0; i < der.length; i++) bytes[i] = der.charCodeAt(i);
  return crypto.subtle.importKey(
    "pkcs8",
    keyBytes,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    true,
    ["sign"],
  );
}

/** Mint a signed RS256 JWT for the given claims. */
async function signJwt(claims, privateKeyPem) {
  const b64url = (obj) =>
    btoa(JSON.stringify(obj)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  const unsigned = `${b64url({ alg: "RS256", typ: "JWT" })}.${b64url(claims)}`;
  const key = await importPrivateKey(privateKeyPem);
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsigned),
  );
  return `${unsigned}.${btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")}`;
}

/** Exchange the service-account JWT for a Google OAuth access token. */
async function getAccessToken(clientEmail, privateKeyPem) {
  const now = Math.floor(Date.now() / 1000);
  const assertion = await signJwt(
    {
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/analytics.readonly",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + JWT_TIMEOUT_SECONDS,
      iat: now,
    },
    privateKeyPem,
  );

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!res.ok) {
    throw new Error(`Failed to get access token: ${await res.text()}`);
  }
  return (await res.json()).access_token;
}

export async function getAnalyticsData() {
  const propertyId = process.env.GOOGLE_ANALYTICS_PROPERTY_ID;
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!propertyId || !clientEmail || !privateKey) {
    throw new Error("Google Analytics environment variables are not properly set");
  }

  try {
    const token = await getAccessToken(clientEmail, privateKey);
    const res = await fetch(
      `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
          dimensions: [{ name: "date" }],
          metrics: [{ name: "activeUsers" }, { name: "screenPageViews" }],
          orderBys: [{ dimension: { dimensionName: "date" } }],
        }),
      },
    );
    if (!res.ok) {
      throw new Error(`Analytics API error: ${await res.text()}`);
    }

    const report = await res.json();
    if (!report.rows) return [];

    // GA returns dates as YYYYMMDD; normalize to "Mon D".
    return report.rows.map((row) => {
      const raw = row.dimensionValues?.[0]?.value || "";
      let date = raw;
      if (raw.length === 8) {
        date = new Date(
          parseInt(raw.slice(0, 4)),
          parseInt(raw.slice(4, 6)) - 1,
          parseInt(raw.slice(6, 8)),
        ).toLocaleDateString("en-US", { month: "short", day: "numeric" });
      }
      return {
        date,
        activeUsers: parseInt(row.metricValues?.[0]?.value || "0"),
        pageViews: parseInt(row.metricValues?.[1]?.value || "0"),
      };
    });
  } catch (err) {
    console.error("Error fetching analytics data:", err?.message || err);
    return [];
  }
}
