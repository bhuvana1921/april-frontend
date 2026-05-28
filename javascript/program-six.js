//check for palindrome

let word = "madam";
let number = 123321;
console.log(word.split(""));

function isPalindrome(text) {
  let arr = text.split("");
  let rev = arr.reverse("").join("");
  console.log("rev value", rev);
  return rev == text;
}

console.log("output", isPalindrome(word));
