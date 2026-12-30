/**
 * Automated Festival Calendar & Animation Configuration for DigiBuddy4U
 * - Automatically detects the active festival based on current IST date (no manual toggling needed).
 * - Supports live preview anytime via URL query param: ?festival=newyear | uttarayan | holi | diwali | navratri | independence | republic | christmas
 * - All displayed copy strictly in clean English.
 */

export const FESTIVAL_DURATION_MS = 11500; // Total duration (~11.5s incl. smooth fade-out)
export const FESTIVAL_FADE_START_MS = 10200; // Start fading out at 10.2s
export const FESTIVAL_INTRO_DELAY_MS = 2750; // Start right as IntroSplash begins wiping up (seamless flow!)

// Variable lunar-calendar festival dates (IST YYYY-MM-DD ranges inclusive)
const LUNAR_FESTIVAL_WINDOWS = {
  holi: [
    ['2026-03-03', '2026-03-04'],
    ['2027-03-21', '2027-03-22'],
    ['2028-03-10', '2028-03-11'],
    ['2029-02-28', '2029-03-01'],
    ['2030-03-19', '2030-03-20'],
  ],
  navratri: [
    ['2026-10-11', '2026-10-19'],
    ['2027-09-30', '2027-10-08'],
    ['2028-10-18', '2028-10-26'],
    ['2029-10-07', '2029-10-15'],
    ['2030-09-27', '2030-10-05'],
  ],
  diwali: [
    ['2026-11-07', '2026-11-10'],
    ['2027-10-28', '2027-10-31'],
    ['2028-10-16', '2028-10-19'],
    ['2029-11-04', '2029-11-07'],
    ['2030-10-25', '2030-10-28'],
  ],
};

function getISTDateParts(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(now);
  const year = Number(parts.find((p) => p.type === 'year')?.value);
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  const day = Number(parts.find((p) => p.type === 'day')?.value);
  const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return { year, month, day, iso };
}

function getNewYearNumber(year, month) {
  // On Dec 30/31 greet the upcoming year; on Jan 1/2 greet the current year
  return month === 12 ? year + 1 : year;
}

export function getFestivalMeta(id, now = new Date()) {
  const { year, month } = getISTDateParts(now);
  const targetYear = getNewYearNumber(year, month);

  const catalog = {
    newyear: {
      id: 'newyear',
      badge: 'New Year Celebration',
      title: `Happy New Year ${targetYear}!`,
      subtitle: 'Wishing you big growth, bright ideas & unstoppable success — DigiBuddy4U',
      durationMs: 12800,
      fadeStartMs: 11400,
      theme: 'night',
      accentGradient: 'from-amber-100 via-yellow-300 to-amber-500',
    },
    christmas: {
      id: 'christmas',
      badge: 'Merry Christmas',
      title: 'Merry Christmas!',
      subtitle: 'Sending warmth, joy & festive cheer to your business — DigiBuddy4U',
      durationMs: 12400,
      fadeStartMs: 11000,
      theme: 'night',
      accentGradient: 'from-red-200 via-white to-emerald-300',
    },
    uttarayan: {
      id: 'uttarayan',
      badge: 'Kite Festival • Makar Sankranti',
      title: 'Happy Uttarayan!',
      subtitle: 'Kai Po Che! May your brand soar higher than every kite in the sky — DigiBuddy4U',
      durationMs: 8600,
      fadeStartMs: 7400,
      theme: 'sky',
      accentGradient: 'from-amber-300 via-orange-400 to-pink-500',
    },
    holi: {
      id: 'holi',
      badge: 'Festival of Colors',
      title: 'Happy Holi!',
      subtitle: 'May your year be filled with vibrant colors, creativity & happiness — DigiBuddy4U',
      durationMs: 8400,
      fadeStartMs: 7200,
      theme: 'holi',
      accentGradient: 'from-pink-400 via-yellow-300 to-cyan-400',
    },
    diwali: {
      id: 'diwali',
      badge: 'Festival of Lights',
      title: 'Happy Diwali!',
      subtitle: 'Wishing you endless prosperity, glowing milestones & joy — DigiBuddy4U',
      durationMs: 8800,
      fadeStartMs: 7600,
      theme: 'diwali',
      accentGradient: 'from-amber-200 via-yellow-400 to-orange-400',
    },
    navratri: {
      id: 'navratri',
      badge: 'Nine Nights of Celebration',
      title: 'Happy Navratri!',
      subtitle: 'Wishing you energy, grace & festive celebrations — DigiBuddy4U',
      durationMs: 8400,
      fadeStartMs: 7200,
      theme: 'navratri',
      accentGradient: 'from-amber-300 via-pink-400 to-orange-400',
    },
    republic: {
      id: 'republic',
      badge: '26 January',
      title: 'Happy Republic Day!',
      subtitle: 'Celebrating the spirit of unity, innovation & India — DigiBuddy4U',
      durationMs: 8200,
      fadeStartMs: 7000,
      theme: 'tricolor',
      accentGradient: 'from-orange-400 via-white to-emerald-400',
    },
    independence: {
      id: 'independence',
      badge: '15 August',
      title: 'Happy Independence Day!',
      subtitle: 'Proudly building digital growth for businesses across India — DigiBuddy4U',
      durationMs: 8200,
      fadeStartMs: 7000,
      theme: 'tricolor',
      accentGradient: 'from-orange-400 via-white to-emerald-400',
    },
  };

  return catalog[id] || null;
}

/**
 * True during Christmas & New Year season (Dec 20 – Jan 5 IST)
 * or when previewing ?festival=newyear | christmas | santa.
 */
export function isSantaCapSeason(now = new Date()) {
  if (typeof window !== 'undefined') {
    try {
      const preview = new URLSearchParams(window.location.search).get('festival')?.toLowerCase().trim();
      if (preview && ['newyear', 'new-year', '31st', 'ny', 'christmas', 'xmas', 'santa'].includes(preview)) {
        return true;
      }
    } catch {
      // Ignore query parse failures
    }
  }
  const { month, day } = getISTDateParts(now);
  return (month === 12 && day >= 20) || (month === 1 && day <= 5);
}

/**
 * Returns { festival, isPreview } for the active date or URL preview param.
 */
export function getActiveFestival(now = new Date()) {
  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const preview = params.get('festival')?.toLowerCase().trim();
      if (preview) {
        // Normalize helpful aliases
        const aliasMap = {
          '31st': 'newyear',
          'new-year': 'newyear',
          newyear: 'newyear',
          ny: 'newyear',
          santa: 'newyear',
          kite: 'uttarayan',
          kites: 'uttarayan',
          sankranti: 'uttarayan',
          'makar-sankranti': 'uttarayan',
          uttarayan: 'uttarayan',
          holi: 'holi',
          diwali: 'diwali',
          deepavali: 'diwali',
          navratri: 'navratri',
          christmas: 'christmas',
          xmas: 'christmas',
          republic: 'republic',
          independence: 'independence',
        };
        const resolved = aliasMap[preview];
        if (resolved) {
          const meta = getFestivalMeta(resolved, now);
          if (meta) return { festival: meta, isPreview: true };
        }
      }
    } catch {
      // Ignore query parse failures
    }
  }

  const { month, day, iso } = getISTDateParts(now);

  // 1. New Year Eve / New Year (Dec 30 – Jan 2)
  if ((month === 12 && day >= 30) || (month === 1 && day <= 2)) {
    return { festival: getFestivalMeta('newyear', now), isPreview: false };
  }

  // 2. Uttarayan / Kite Festival (Jan 13 – Jan 15)
  if (month === 1 && day >= 13 && day <= 15) {
    return { festival: getFestivalMeta('uttarayan', now), isPreview: false };
  }

  // 3. Republic Day (Jan 26)
  if (month === 1 && day === 26) {
    return { festival: getFestivalMeta('republic', now), isPreview: false };
  }

  // 4. Independence Day (Aug 15)
  if (month === 8 && day === 15) {
    return { festival: getFestivalMeta('independence', now), isPreview: false };
  }

  // 5. Christmas (Dec 24 – Dec 26)
  if (month === 12 && day >= 24 && day <= 26) {
    return { festival: getFestivalMeta('christmas', now), isPreview: false };
  }

  // 6. Variable lunar festivals (Holi, Navratri, Diwali)
  for (const [id, ranges] of Object.entries(LUNAR_FESTIVAL_WINDOWS)) {
    for (const [start, end] of ranges) {
      if (iso >= start && iso <= end) {
        return { festival: getFestivalMeta(id, now), isPreview: false };
      }
    }
  }

  return { festival: null, isPreview: false };
}
