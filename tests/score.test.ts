import assert from "node:assert/strict";
import test from "node:test";
import { scoreFindings, type Finding } from "../src/lib/analyze.ts";

test("resta el peso de los fallos", () => {
  const findings: Finding[] = [
    { id: "a", ok: true, title: "", detail: "", fix: "", weight: 20 },
    { id: "b", ok: false, title: "", detail: "", fix: "", weight: 15 },
  ];
  assert.equal(scoreFindings(findings), 85);
});
