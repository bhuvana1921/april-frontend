// no of occurances of letter e
//Largest words

let str = "I live in Bangalore";
let newStr = str.split("");
console.log(str.split("").length);
let count = 0;
for (i = 0; i <= newStr.length; i++) {
  if (newStr[i] == "e") {
    count++;
  }
}
console.log("No of occurance of e is :", count);
