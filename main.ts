// Seven-Day Desk-Break Plan: one short routine per day, each five
// minutes or less with no equipment. Written to /output/entry.txt.
// Revised: gave every day a time budget so nobody overruns lunch.
import { mkdirSync, writeFileSync } from "node:fs";

const days = [
  "SEVEN-DAY DESK-BREAK PLAN - 5 minutes a day, no equipment.",
  "Day 1 Neck & Shoulders (4 min): 10 neck rolls each way, 10 shoulder shrugs held 3 seconds, hands clasped behind your back, chest open, 30 seconds.",
  "Day 2 Eyes & Posture (3 min): 20-20-20 rule, three rounds; warm palms over closed eyes, 30 seconds; sit tall, 10 backward shoulder rolls.",
  "Day 3 Wrists & Fingers (3 min): prayer stretch 20 seconds, reverse prayer 20 seconds, fist-and-splay your fingers 10 rounds. Shake it all out.",
  "Day 4 Stand-Up Reset (4 min): stand, 10 calf raises, 10 chair-height squats, march in place 1 minute with a real arm swing.",
  "Day 5 Spine (4 min): seated twist 20 seconds a side; chair cat-cow, 8 rounds; reach overhead and lean each way, 15 seconds a side.",
  "Day 6 Legs & Circulation (5 min): ankle circles, 10 per foot; under-desk leg extensions, 10 per leg; stand up and walk for a glass of water.",
  "Day 7 Full Reset (5 min): repeat your favourite moves of the week; end with 1 minute of slow breathing, eyes closed.",
];

const plan = days.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(plan);
