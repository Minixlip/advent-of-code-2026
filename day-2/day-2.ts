import fs from 'fs';

const data = fs.readFileSync('day-2-data.txt').toString().trim();

function distanceTraveled(path: string) {
  const order = 'roygbv';
  let sequence = 0;
  let distance = 0;

  for (const colour of path) {
    do {
      sequence = (sequence + 1) % order.length;
      distance++;
    } while (order[sequence] !== colour);
  }

  return distance;
}

function distancePartTwo(path: string) {
  const order = 'roygbv';
  const counts = new Map<string, number>();

  let sequence = 0;
  let distance = 0;

  for (const color of path) {
    counts.set(color, (counts.get(color) || 0) + 1);
  }

  for (let i = 0; i < path.length; i++) {
    for (let steps = 6; steps >= 1; steps--) {
      const next = (sequence + steps) % order.length;
      const color = order[next];

      if ((counts.get(color) || 0) > 0) {
        counts.set(color, counts.get(color)! - 1);
        sequence = next;
        distance += steps;
        break;
      }
    }
  }

  return distance;
}

console.log(distancePartTwo(data.trim()));
