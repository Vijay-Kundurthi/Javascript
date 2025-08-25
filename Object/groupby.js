const people = [
  { name: "Alice", age: 21 },
  { name: "Bob", age: 25 },
  { name: "Carol", age: 21 },
  { name: "Dave", age: 25 },
];

const group = Object.groupBy(people, people => people.age);
console.log(group);
