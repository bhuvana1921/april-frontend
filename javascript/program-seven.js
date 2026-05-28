let str1 = "heart";
let str2 = "earth";

function isAnogram(word1, word2) {
  let arr1 = word1.split("").sort().join("");
  let arr2 = word2.split("").sort().join("");
  console.log(arr1);
  console.log(arr2);
  return arr1 == arr2;
}

if (isAnogram(str1, str2) == true) {
  console.log("the two words are anogram");
} else {
  console.log("the two words are not anogram");
}
