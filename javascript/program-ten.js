let n = 5;
function factorial(num) {
  if (num == 0) {
    return 1;
  }
  let fact = 1;

  for (let i = 1; i <= n; i++) {
    fact = fact * i;
  }
  return fact;
}
console.log(factorial(n));
