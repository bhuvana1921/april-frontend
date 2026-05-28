let str = "Bangalore";
console.log(str);
console.log(str.length);

console.log(str.toLocaleLowerCase());
console.log(str.toLocaleUpperCase());
console.log(str.charAt(0));
console.log(str.charAt(2));
console.log(str.repeat(1));
console.log(str.repeat(2));

let city1 = "Dharwad";
let city2 = "Hubli";

console.log(city1 + " " + city2);
console.log(city1.concat(" ", city2));

let para = "I live in Bangalore";

console.log(para.includes("live"));
console.log(para.includes("abc"));
console.log(para.indexOf("live"));
console.log(para.indexOf("livessss"));
console.log(para.indexOf("in"));

console.log(para.split(""));
console.log(para.split("").join(""));

console.log(para.split("  "));

let para2 = "I  live  in  Bangalore";

console.log(para2.split("  ").join("  "));

console.log(para2.split(3));
