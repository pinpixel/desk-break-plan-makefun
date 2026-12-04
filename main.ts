import { mkdirSync, writeFileSync } from "node:fs";

// A seven-day desk-break plan: one short, safe, specific routine per day, no equipment.
const line = "Day 1 (Mon, 10:30): Neck reset - tilt ear to shoulder 20s each side x2; chin tucks x8. Day 2: Eye rest - 20-20-20 rule, look 20ft away 20s, repeat x6; slow blinks x10. Day 3: Shoulder rescue - shoulder rolls x10 each way; cross-body arm stretch 30s each side. Day 4: Posture reset - sit tall, squeeze shoulder blades 5s x8; chest opener, hands clasped behind back, 30s x2. Day 5: Back and hips - seated spinal twist 30s each side; standing back extension, hands on hips, 10s x5. Day 6: Wrist and fingers - prayer stretch 20s; finger spreads x10; wrist circles x10 each way. Day 7: Breathing reset - inhale 4 counts, hold 4, exhale 6, x8 rounds; finish with 1 minute of relaxed standing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
