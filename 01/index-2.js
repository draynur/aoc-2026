import fs from "node:fs";

try {
  const data = fs.readFileSync("./input.txt", "utf8");
  const dataToArray = data.split("\n");
  const results = {};

  for (let number of dataToArray) {
    if (number === '') continue;
    if (results[number] !== undefined) {
      results[number]++;
    } else {
      results[number] = 1;
    }
  }

  const final = Object.entries(results).sort((a, b) => {
    return a[1] > b[1] ? 1 : a[1] < b[1] ? -1 : 0;
  });

  const winners = final.slice(0, 3);
  console.log({ winners });

  const result = winners.reduce((acc, val, idx, arr) => {
    console.log({ int: parseInt(val[0]) });
    return (acc *= parseInt(val[0]));
  }, 1);

  console.log({ result });
} catch (err) {
  console.error(err);
}
