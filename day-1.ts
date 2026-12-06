import fs from 'fs';

const data = fs
  .readFileSync('day-1-data.txt')
  .toString()
  .split('\n')
  .map((x) => +x)
  .filter((x) => x);

function threeMostCommon(codes: number[]) {
  const count: any = {};

  for (const code of codes) {
    count[code] = count[code] + 1 || 1;
  }

  const result = Object.entries(count)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map((x) => x[0]);

  const [a, b, c] = result;

  return a * b * c;
}

console.log(threeMostCommon(data));
