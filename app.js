const fs = require("fs");

const files = ["1.txt", "2.txt", "3.txt"];
const outputFile = "out.txt";

const data = files.map(f =>
    fs.readFileSync(f, "utf8").split(/\r?\n/)
);

let indexes = [0, 0, 0];
let block = 1;
let result = [];

while (indexes.some((idx, i) => idx < data[i].length)) {
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < block; j++) {
            if (indexes[i] < data[i].length) {
                result.push(data[i][indexes[i]]);
                indexes[i]++;
            }
        }
    }
    block++;
}

fs.writeFileSync(outputFile, result.join("\n"), "utf8");
console.log("Finished");
