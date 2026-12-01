import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'v2.4.1 — Patched the "I\u2019ll start Monday" loop. It now restarts every Monday. Bug #104: motivation still not found.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
