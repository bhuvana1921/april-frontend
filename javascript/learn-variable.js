var name = "David";
var name = "Johnson";

console.log(name);

//var can be re declared
//var can be re initilized

//let learning

let city = "Bangalore";
city = "Mysore";

console.log(city);

//let cannot be re declared
//let can be re initialized

const area = "Bashyam Circle";

console.log(area);

//const cannot be re declared
//const cannot be re initialized

{
  let month = "May";
  console.log("inside", month);
}

//console.log("outside", month);

{
  const month = "May";
  console.log("inside", month);
}
//console.log("outside", month);

{
  var month = "May";
  console.log("inside", month);
}

console.log("outside", month);
