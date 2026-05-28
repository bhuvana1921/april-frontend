let arr = [1, 2, 3, 4, 5];
let value = 7;

//o/p [[1,4],[2,3]]

function findIndexPairs(ar, val) {
  let op = [];
  for (let i = 0; i < ar.length; i++) {
    for (let j = i + 1; j < ar.length; j++) {
      if (ar[i] + ar[j] == val) {
        op.push([i, j]);
      }
    }
  }
  return op;
}

let arr2 = findIndexPairs(arr, value);
console.log(arr2);
