import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { EARNABLE_THRESHOLDS, calculateSingleActivity } from "../src/activity-service.js";

const context = { window: {} };
vm.runInNewContext(readFileSync(new URL("../../js/achievements-data.js", import.meta.url), "utf8"), context);
const { ACHIEVEMENT_CATALOGUE, calculateTierProgress, buildProfileState } = context.window;

test("seven public earnable achievements in frontend and Worker", () => {
  const publicBadges = ACHIEVEMENT_CATALOGUE.filter(item => item.category === "earnable");
  assert.equal(ACHIEVEMENT_CATALOGUE.length, 15);
  assert.equal(publicBadges.length, 7);
  assert.equal(Object.keys(EARNABLE_THRESHOLDS).length, 7);
  assert.deepEqual(Array.from(publicBadges, item => item.id).sort(), Object.keys(EARNABLE_THRESHOLDS).sort());
  assert.equal(calculateSingleActivity("finishing-touch", null), null);
});

test("restricted badge never contributes inferred progress or next target", () => {
  const restricted = ACHIEVEMENT_CATALOGUE.find(item => item.id === "finishing-touch");
  assert.equal(restricted.category, "restricted");
  const progress = calculateTierProgress(restricted, 100, 4);
  assert.equal(progress.status, "restricted");
  assert.equal(progress.nextThreshold, null);
  assert.equal(progress.currentCount, null);
  const achievements = Object.fromEntries(Array.from(ACHIEVEMENT_CATALOGUE.filter(item => item.category === "earnable"), item => [item.id, { tier: 1, count: item.tiers[0].threshold }]));
  achievements["finishing-touch"] = { tier: 4, count: 100 };
  const report = buildProfileState({ achievements });
  assert.equal(report.totalEarnableCount, 7);
  assert.equal(report.earnedEarnableCount, 7);
  assert.equal(report.remainingCount, 0);
  assert.equal(report.completionPercent, 100);
  assert.notEqual(report.nextUp?.id, "finishing-touch");
});

test("observed restricted tier remains visible without a public progress target", () => {
  const report = buildProfileState({ achievements: { "finishing-touch": { status: "earned", tier: 2, source: "github-achievement-pages" } } });
  const restricted = report.catalogue.find(item => item.id === "finishing-touch");
  assert.equal(restricted.progress.status, "earned");
  assert.equal(restricted.progress.earnedTierLevel, 2);
  assert.equal(restricted.progress.nextTier, null);
  assert.equal(report.earnedEarnableCount, 0);
});
