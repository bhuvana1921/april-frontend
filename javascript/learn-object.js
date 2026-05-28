let transaction = {
  upi: "a@a.com",
  number: 1234,
};

console.log(transaction.upi);
console.log(transaction["upi"]);

transaction["account"] = "icici";

console.log(transaction);

//object methods

console.log(Object.keys(transaction));
console.log(Object.values(transaction));

let obj1 = {
  name: "David",
  age: 20,
};

let obj2 = {
  name: "Johnson",
  age: 23,
  city: "Bangalore",
};
Object.assign(obj1, obj2);
console.log(obj1);
console.log(obj2);

let transactions = [
  { upi: "a", number: "122", status: "success" },
  { upi: "b", number: "123", status: "failure" },
  { upi: "c", number: "124", status: "success" },
  { upi: "d", number: "125", status: "failure" },
];

for (let i = 0; i < transactions.length; i++) {
  console.log("value is", transactions[i]);
}
let newArr = [];

for (let i = 0; i < transactions.length; i++) {
  if (transactions[i].status == "failure") {
    newArr.push(transactions[i]);
  }
}
console.log(newArr);
