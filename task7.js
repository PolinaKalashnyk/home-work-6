var salaries1 = {
  John: 100,
  Bill: 300,
  Mike: 250,
};

var salaries2 = {
  Cris: 150,
  Brain: 600,
  John: 300,
  Steve: 400,
  Bill: 50,
};

function getAverage(salaries) {
  var sum = 0;
  var count = 0;

  for (var key in salaries) {
    sum += salaries[key];
    count++;
  }

  return sum / count;
}

console.log(getAverage(salaries1));
console.log(getAverage(salaries2));
