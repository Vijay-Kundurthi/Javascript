const nums = [1, 2, 3];

const mapped = nums.map(n => [n * 2]);
console.log('Map:' + mapped)
// Result: [[2], [4], [6]] — array of arrays

const flatMapped = nums.flatMap(n =>[n * 2]);

console.log('flatMap:' + flatMapped)
// Result: [2,4,6] — array of arrays