let team = "RCB";

switch (team) {
  case "RCB":
    console.log("way to finals");
    break;

  case "CSK":
    console.log("eliminated");
    break;

  case "PBKS":
    console.log("lost in end");
  default:
    console.log("no team");
}

//example two

let score = 80;

switch (true) {
  case score > 75:
    console.log("distinction");
    break;

  case score > 65 && score < 75:
    console.log("first class");
    break;

  default:
    console.log("second class");
}
