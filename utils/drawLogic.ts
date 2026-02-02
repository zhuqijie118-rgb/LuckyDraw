
import { Participant, DrawResult } from '../types';

/**
 * A simple seeded random number generator (Mulberry32)
 */
function seededRandom(seed: number) {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/**
 * Generates a deterministic derangement of the input array based on a fixed seed.
 * This ensures every user who opens the link gets the same "truth" mapping.
 */
export function performDraw(participants: Participant[]): DrawResult[] {
  if (participants.length < 2) return [];

  // Fixed unique seed for the 705 event
  const seed = 7058888; 
  const nextRand = seededRandom(seed);

  let targets = [...participants];
  let success = false;
  let attempts = 0;
  const maxAttempts = 100;

  while (!success && attempts < maxAttempts) {
    attempts++;
    // Seeded Fisher-Yates shuffle
    for (let i = targets.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [targets[i], targets[j]] = [targets[j], targets[i]];
    }

    // Check if anyone drew themselves
    success = participants.every((p, index) => p.id !== targets[index].id);
  }

  // Fallback to a simple shift if shuffle fails
  if (!success) {
    targets = [...participants.slice(1), participants[0]];
  }

  return participants.map((p, index) => ({
    from: p,
    to: targets[index]
  }));
}
