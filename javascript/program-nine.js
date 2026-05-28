let str = "hello morning";

function countVowels(sentence) {
  let count = 0;
  let vowels = ["a", "e", "i", "o", "u"];
  let arr = sentence.split("");
  for (let i = 0; i < arr.length; i++) {
    if (vowels.includes(arr[i])) {
      count++;
    }
  }
  return count;
}

console.log(countVowels(str));
