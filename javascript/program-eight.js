let arr = [1, 2, 2, 3, 4, 5, 5, 5];
let removedDuplicates = [];

for (let i = 0; i < arr.length; i++) {
  if (removedDuplicates.indexOf(arr[i]) == -1) {
    removedDuplicates.push(arr[i]);
  }
}

console.log(removedDuplicates);

//function for remove duplicates

function removeDuplicates(val) {
  let removedDuplicates2 = [];

  for (let i = 0; i < val.length; i++) {
    if (removedDuplicates2.indexOf(val[i]) == -1) {
      removedDuplicates2.push(val[i]);
    }
  }
  return removedDuplicates2;
}

console.log(removeDuplicates(arr));
