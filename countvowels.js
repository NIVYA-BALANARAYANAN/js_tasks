//count the vowels in an array.

let a = ["I love coding javascript and I believe my self"];

let count = a
  .join("")
  .toLowerCase()
  .split("")
  .filter(ch => "aeiou".includes(ch))
  .length;

console.log(count);