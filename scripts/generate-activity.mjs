import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "vanrcg";
const TOKEN = process.env.METRICS_TOKEN || process.env.GITHUB_TOKEN || "";
const OUT_DIR = process.env.OUT_DIR || path.resolve(process.cwd(), "assets");
const USE_SEED = process.argv.includes("--seed") || !TOKEN;

const QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
          }
        }
      }
    }
  }
}
`;

function computeMetricsFromDays(days) {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;

  for (const d of sorted) {
    if (d.contributionCount > 0) {
      activeDays++;
      running++;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  let idx = sorted.length - 1;
  if (idx >= 0 && sorted[idx].contributionCount === 0) {
    idx--;
  }
  while (idx >= 0 && sorted[idx].contributionCount > 0) {
    currentStreak++;
    idx--;
  }

  const monthMap = new Map();
  for (const d of sorted) {
    const ym = d.date.slice(0, 7);
    monthMap.set(ym, (monthMap.get(ym) || 0) + d.contributionCount);
  }
  const monthly = [...monthMap.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-12)
    .map(([ym, count]) => ({
      label: `${ym.slice(2, 4)}/${ym.slice(5, 7)}`,
      count,
    }));

  const totalContributions = sorted.reduce((sum, d) => sum + d.contributionCount, 0);
  return { totalContributions, currentStreak, longestStreak, activeDays, monthly };
}

async function fetchLiveMetrics() {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "vanrcg-profile-telemetry",
    },
    body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status} ${await res.text()}`);
  }
  const json = await res.json();
  if (json.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  }

  const cal = json.data.user.contributionsCollection.contributionCalendar;
  const days = cal.weeks.flatMap((w) => w.contributionDays);
  const metrics = computeMetricsFromDays(days);
  metrics.totalContributions = cal.totalContributions;
  return metrics;
}

function getSeedMetrics() {
  return {
    totalContributions: 693,
    currentStreak: 3,
    longestStreak: 12,
    activeDays: 142,
    monthly: [
      { label: "26/01", count: 38 },
      { label: "26/02", count: 44 },
      { label: "26/03", count: 62 },
      { label: "26/04", count: 51 },
      { label: "26/05", count: 68 },
      { label: "26/06", count: 54 },
      { label: "26/07", count: 49 },
      { label: "26/08", count: 72 },
      { label: "26/09", count: 64 },
      { label: "26/10", count: 79 },
      { label: "26/11", count: 88 },
      { label: "26/12", count: 24 },
    ],
  };
}

function buildSmoothPath(points) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function renderActivitySvg(metrics, mode) {
  const isDark = mode === "dark";
  const c = isDark
    ? {
        bg: "#09090B",
        cardBg: "#111113",
        border: "#27272A",
        ink: "#3F3F46",
        grid: "#27272A",
        title: "#FAFAFA",
        muted: "#A1A1AA",
        accent: "#FAFAFA",
        dotOpacity: "0.11",
      }
    : {
        bg: "#F8FAFC",
        cardBg: "#FFFFFF",
        border: "#E2E8F0",
        ink: "#CBD5E1",
        grid: "#E2E8F0",
        title: "#0F172A",
        muted: "#64748B",
        accent: "#0F172A",
        dotOpacity: "0.14",
      };

  const chartLeft = 42;
  const chartRight = 852;
  const chartTop = 144;
  const chartBottom = 216;
  const chartW = chartRight - chartLeft;
  const chartH = chartBottom - chartTop;

  const monthly = metrics.monthly;
  const maxVal = Math.max(10, ...monthly.map((m) => m.count));
  const yCeiling = Math.ceil(maxVal / 20) * 20;

  const pts = monthly.map((m, i) => {
    const x = chartLeft + (monthly.length > 1 ? (i / (monthly.length - 1)) * chartW : chartW / 2);
    const y = chartBottom - (m.count / yCeiling) * chartH;
    return { x, y, label: m.label, count: m.count };
  });

  const linePath = buildSmoothPath(pts);
  const areaPath =
    pts.length > 0
      ? `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${chartBottom} L ${pts[0].x.toFixed(1)} ${chartBottom} Z`
      : "";

  const yTicks = [0, Math.round(yCeiling / 2), yCeiling];
  const yGridMarkup = yTicks
    .map((val) => {
      const y = chartBottom - (val / yCeiling) * chartH;
      return `
      <line x1="${chartLeft}" y1="${y.toFixed(1)}" x2="${chartRight}" y2="${y.toFixed(1)}" stroke="${c.grid}" stroke-width="1" stroke-dasharray="3 4" />
      <text x="${chartLeft - 8}" y="${(y + 3.5).toFixed(1)}" class="mono" font-size="9.5" fill="${c.muted}" text-anchor="end">${val}</text>`;
    })
    .join("");

  const xLabelsMarkup = pts
    .map(
      (p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="2.6" fill="${c.bg}" stroke="${c.accent}" stroke-width="1.6" />
      <text x="${p.x.toFixed(1)}" y="${chartBottom + 16}" class="mono" font-size="9.5" fill="${c.muted}" text-anchor="middle">${p.label}</text>`
    )
    .join("");

  const kpis = [
    { label: "CONTRIBUTIONS (12M)", value: metrics.totalContributions.toLocaleString("en-US") },
    { label: "CURRENT STREAK", value: `${metrics.currentStreak}d` },
    { label: "LONGEST STREAK", value: `${metrics.longestStreak}d` },
    { label: "ACTIVE DAYS", value: `${metrics.activeDays}` },
  ];

  const kpiWidth = 197;
  const kpiGap = 14;
  const kpiMarkup = kpis
    .map((k, i) => {
      const x = 24 + i * (kpiWidth + kpiGap);
      return `
    <g transform="translate(${x}, 54)">
      <rect x="0" y="0" width="${kpiWidth}" height="62" fill="${c.cardBg}" fill-opacity="0.92" stroke="${c.border}" stroke-width="1" />
      <text x="14" y="21" class="mono" font-size="9.5" font-weight="500" letter-spacing="0.9" fill="${c.muted}">${k.label}</text>
      <text x="14" y="48" class="sans" font-size="22" font-weight="700" letter-spacing="-0.5" fill="${c.title}">${k.value}</text>
    </g>`;
    })
    .join("");

  const updatedDate = new Date().toISOString().slice(0, 10);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 250" width="880" height="250" role="img" aria-label="GitHub commit telemetry for ${USERNAME}: ${metrics.totalContributions} contributions in the last 12 months, ${metrics.currentStreak} day current streak, ${metrics.longestStreak} day longest streak">
  <defs>
    <pattern id="dotGridAct-${mode}" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="10" r="1" fill="${c.title}" fill-opacity="${c.dotOpacity}" />
    </pattern>
    <clipPath id="actClip">
      <rect x="0.5" y="0.5" width="879" height="249" />
    </clipPath>
    <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c.accent}" stop-opacity="${isDark ? "0.18" : "0.12"}" />
      <stop offset="100%" stop-color="${c.accent}" stop-opacity="0" />
    </linearGradient>
    <style>
      .sans { font-family: 'Plus Jakarta Sans', 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
      .mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }

      .curve-glow {
        fill: none;
        stroke: ${c.accent};
        stroke-width: 2.2;
        stroke-dasharray: 140 900;
        animation: ridgeSweep 6.5s linear infinite;
      }
      .live-dot {
        animation: dotBreath 2.4s ease-in-out infinite;
      }
      @keyframes ridgeSweep {
        0% { stroke-dashoffset: 1040; }
        100% { stroke-dashoffset: 0; }
      }
      @keyframes dotBreath {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }
      @media (prefers-reduced-motion: reduce) {
        .curve-glow, .live-dot { animation: none; }
      }
    </style>
  </defs>

  <g clip-path="url(#actClip)">
    <rect x="0" y="0" width="880" height="250" fill="${c.bg}" />
    <rect x="0" y="0" width="880" height="250" fill="url(#dotGridAct-${mode})" />

    <!-- Corner Crosshairs -->
    <text x="10" y="16" class="mono" font-size="10" fill="${c.ink}">+</text>
    <text x="870" y="16" class="mono" font-size="10" fill="${c.ink}" text-anchor="end">+</text>
    <text x="10" y="242" class="mono" font-size="10" fill="${c.ink}">+</text>
    <text x="870" y="242" class="mono" font-size="10" fill="${c.ink}" text-anchor="end">+</text>

    <!-- Header -->
    <rect class="live-dot" x="24" y="22" width="6" height="6" fill="${c.accent}" />
    <text x="38" y="29" class="mono" font-size="10.5" font-weight="500" letter-spacing="1.4" fill="${c.title}">// CONTRIBUTION TELEMETRY</text>
    <text x="856" y="29" class="mono" font-size="10" letter-spacing="0.8" fill="${c.muted}" text-anchor="end">SYNCED ${updatedDate} · @${USERNAME.toUpperCase()}</text>
    <line x1="24" y1="42" x2="856" y2="42" stroke="${c.border}" stroke-width="1" />

    <!-- KPI Row -->${kpiMarkup}

    <!-- Monthly Area Chart -->
    <g>${yGridMarkup}
      <path d="${areaPath}" fill="url(#areaGrad)" />
      <path d="${linePath}" fill="none" stroke="${c.accent}" stroke-width="1.6" opacity="0.65" />
      <path class="curve-glow" d="${linePath}" />${xLabelsMarkup}
    </g>
  </g>

  <rect x="0.5" y="0.5" width="879" height="249" fill="none" stroke="${c.border}" stroke-width="1" />
</svg>
`;
}

async function main() {
  const metrics = USE_SEED ? getSeedMetrics() : await fetchLiveMetrics();
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(path.join(OUT_DIR, "activity-dark.svg"), renderActivitySvg(metrics, "dark"), "utf8");
  await writeFile(path.join(OUT_DIR, "activity-light.svg"), renderActivitySvg(metrics, "light"), "utf8");
  console.log(
    `Generated activity SVGs (${USE_SEED ? "seed" : "live"}): ${metrics.totalContributions} contributions, ${metrics.currentStreak}d streak, ${metrics.longestStreak}d best.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
