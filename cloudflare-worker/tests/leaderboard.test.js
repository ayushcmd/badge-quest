import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const script = readFileSync(new URL("../../js/leaderboard.js", import.meta.url), "utf8");
function setup(storage = new Map()) {
  const window = { localStorage: { getItem: k => storage.get(k) ?? null, setItem: (k,v) => storage.set(k,v) } };
  vm.runInNewContext(script, { window });
  return window.BadgeQuestLeaderboard;
}
function profile(username, tiers, analyzedAt = 1000) {
  return { username, isLive: true, analyzedAt, catalogue: Array.from({length:7}, (_, i) => ({ category:"earnable", progress:{status: tiers[i] ? "earned" : "locked", earnedTierLevel: tiers[i] || 0}, detectionMeta:{status:"locked"} })).concat({category:"restricted",progress:{status:"earned",earnedTierLevel:4}}) };
}
test("ranks real analyzed profiles by badge count then tier points", () => {
  const board = setup();
  board.record(profile("one",[4]));
  board.record(profile("two",[1,1]));
  board.record(profile("three",[2,1]));
  assert.deepEqual(Array.from(board.ranked(7), x => x.username), ["three","two","one"]);
  assert.equal(board.ranked(7)[0].tiers,3);
});
test("deduplicates case-insensitively, keeps newer snapshots, ties share rank", () => {
  const board = setup();
  board.record(profile("Alice",[1],1000));
  board.record(profile("ALICE",[2],2000));
  board.record(profile("alice",[4],500));
  board.record(profile("bob",[2],1500));
  assert.equal(board.ranked(7).length,2);
  assert.equal(board.ranked(7)[0].tiers,2);
  assert.deepEqual(Array.from(board.ranked(7), x=>x.rank),[1,1]);
});
test("persists across reload, excludes samples, clears saved history", () => {
  const storage = new Map();
  const board = setup(storage);
  assert.equal(board.record({...profile("demo",[4]),isExample:true}),false);
  board.record(profile("real",[1]));
  const reloaded = setup(storage);
  assert.equal(reloaded.ranked(7).length,1);
  reloaded.clear();
  assert.equal(setup(storage).ranked(7).length,0);
});
test("handles partial data, rejects malformed records and limits history", () => {
  const board = setup();
  const p=profile("partial",[1]);
  p.catalogue[1].detectionMeta={status:"unavailable"};
  board.record(p);
  assert.equal(board.ranked(7)[0].unknown,1);
  assert.equal(board.record(profile("<script>",[1])),false);
  for(let i=0;i<110;i++) board.record(profile("user"+i,[1],2000+i));
  assert.equal(board.ranked(7).length,100);
  assert.equal(board.ranked(8).length,0);
});
