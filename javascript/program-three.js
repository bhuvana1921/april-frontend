let para = "I live in Bangalore";
let newPara = para.split(" ");
console.log(newPara);
console.log(newPara[0].length);
let largest = newPara[0];
for (let i = 0; i < newPara.length; i++) {
  if (newPara[i].length > largest.length) {
    largest = newPara[i];
  }
}

console.log(largest, "is the largest word");
