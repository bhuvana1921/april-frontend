let str = "Hello, I am attending class";

function largestWord(sentence) {
  let arr = sentence.split(" ");
  let largest = "";
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > largest.length) {
      largest = arr[i];
    }
  }
  return largest.length;
}

let largeWord = largestWord(str);
console.log("Largest word = ", largeWord);

let city = "Bangalore        ";
console.log("city", city.trim().length);
