import fs from "node:fs";

try {
  const data = "roygbv".repeat(10_000);
  const program = fs.readFileSync("./input.txt", "utf8").trim();
  let distance = 0;

  // We first find the fist instance of the red waypoint 'r'
  let index = data.indexOf("r");

  // Now we loop through the program, jumping to the next character and recording the distance
  for (const instruction of program) {
    let new_index = data.indexOf(instruction, index);
    distance += new_index - index;

    console.log({ instruction, new_index, distance, index });
    index = new_index + 1;
  }

  console.log({ distance });
} catch (err) {
  console.error(err);
}
