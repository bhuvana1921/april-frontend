let arr = [1, 2, 5, 4, 6];
console.log(arr);
let largest = arr[0];
let secondLargest = arr[1];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }
}
for (let j = 0; j < arr.length; j++) {
  if (arr[j] < largest && arr[j] > secondLargest) {
    secondLargest = arr[j];
  }
}

console.log(largest);
console.log(secondLargest);
