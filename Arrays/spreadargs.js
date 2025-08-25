const arr1 = [1,2,3];
const arr2 = [4,5,5];
const arr3 = [1,2,3];

const result = [...arr1, ...arr2, ...arr3];
console.log('Result', result);
const q1 = ["Jan", "Feb", "Mar"];
const q2 = ["Apr", "May", "Jun"];
const q3 = ["Jul", "Aug", "Sep"];
const q4 = ["Oct", "Nov", "Des"];

const year = [...q1, ...q2, ...q3, ...q4];
console.log('Year = ' + year);

const numbers = [23,55,21,87,56];
console.log('Min:'+Math.min(...numbers));
console.log('Max:'+Math.max(...numbers));

let [a, ...rest] = q1;
console.log('a:', a);
console.log('rest:', rest);
