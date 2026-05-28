for (let i = 1; i <= 5; i++) {
  let str = "* ";
  console.log(str.repeat(i));
}

for (let i = 4; i >= 1; i--) {
  let str = "* ";
  console.log(str.repeat(i));
}

for (i = 1; i <= 5; i++) {
  let str = "* ";
  let space = " ";
  console.log(space.repeat(5 - i) + str.repeat(i));
}
