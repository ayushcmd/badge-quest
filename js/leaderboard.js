/** Browser-local ranking of successfully analyzed public profiles. */
(function () {
  "use strict";
  const KEY = "badgequest_leaderboard_v1";
  const MAX_ENTRIES = 100;
  const VALID_LOGIN = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
  let memory = [];

  function valid(entry) {
    return entry && typeof entry.username === "string" && VALID_LOGIN.test(entry.username) &&
      Number.isInteger(entry.earned) && Number.isInteger(entry.total) &&
      entry.total > 0 && entry.earned >= 0 && entry.earned <= entry.total &&
      Number.isInteger(entry.tiers) && entry.tiers >= entry.earned && entry.tiers <= entry.earned * 4 &&
      Number.isInteger(entry.unknown) && entry.unknown >= 0 && entry.unknown <= entry.total - entry.earned &&
      Number.isFinite(entry.analyzedAt) && entry.analyzedAt > 0;
  }

  function read() {
    try {
      const raw = window.localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) memory = parsed.filter(valid).slice(0, MAX_ENTRIES);
    } catch (_) { /* Continue with in-memory history when storage is blocked. */ }
    return memory.slice();
  }

  function write(entries) {
    memory = entries.slice(0, MAX_ENTRIES);
    try { window.localStorage.setItem(KEY, JSON.stringify(memory)); } catch (_) {}
  }

  function record(profile) {
    if (!profile || profile.isExample || profile.isLive !== true ||
        typeof profile.username !== "string" || !VALID_LOGIN.test(profile.username) ||
        !Array.isArray(profile.catalogue)) return false;
    const badges = profile.catalogue.filter(item => item.category === "earnable");
    if (!badges.length) return false;
    const earned = badges.filter(item => item.progress?.status === "earned");
    const tiers = earned.reduce((sum, item) => sum + Math.max(1, Math.min(4, Number.isInteger(item.progress.earnedTierLevel) ? item.progress.earnedTierLevel : 1)), 0);
    // Missing evidence is not proof that an achievement was not earned.
    const unknown = badges.filter(item => item.progress?.status !== "earned" &&
      (!item.detectionMeta?.status || ["unsupported", "unavailable"].includes(item.detectionMeta.status) || item.progress?.corsRestricted)).length;
    const entry = { username: profile.username, earned: earned.length, total: badges.length, tiers, unknown,
      analyzedAt: Number.isFinite(profile.cachedAt) && profile.isFromCache ? profile.cachedAt :
        Number.isFinite(profile.analyzedAt) ? profile.analyzedAt : Date.now() };
    if (!valid(entry)) return false;
    const entries = read();
    const key = entry.username.toLowerCase();
    const previous = entries.find(item => item.username.toLowerCase() === key);
    if (previous && previous.analyzedAt > entry.analyzedAt) return false;
    write([entry, ...entries.filter(item => item.username.toLowerCase() !== key)].sort((a, b) => b.analyzedAt - a.analyzedAt));
    return true;
  }

  function ranked(total) {
    const unique = new Map();
    for (const entry of read()) {
      if (entry.total !== total) continue;
      const key = entry.username.toLowerCase();
      if (!unique.has(key) || unique.get(key).analyzedAt < entry.analyzedAt) unique.set(key, entry);
    }
    const sorted = [...unique.values()].sort((a, b) => b.earned - a.earned || b.tiers - a.tiers || a.username.localeCompare(b.username, "en", { sensitivity: "base" }));
    let rank = 0, previous = null;
    return sorted.map((entry, i) => {
      if (!previous || previous.earned !== entry.earned || previous.tiers !== entry.tiers) rank = i + 1;
      previous = entry;
      return { ...entry, rank };
    });
  }

  function clear() { write([]); }

  window.BadgeQuestLeaderboard = { record, ranked, clear };
})();
