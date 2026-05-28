function sayHello() {
  console.log("say hi");
}

function sum(a, b) {
  console.log("sum is", a + b);
}

function sum2(a, b) {
  return a + b;
}

sayHello();
sum(5, 4);
let sumValue = sum2(5, 10);
console.log(sumValue);
console.log("sum is", sum2(12, 16));

let sayHello2 = function () {
  console.log("say Hello");
};

sayHello2();

let add = function (a, b) {
  console.log(a + b);
};

add(6, 12);

let addition = function (a, b) {
  return a + b;
};

let addValue = addition(23, 25);
console.log("addition is", addValue);
