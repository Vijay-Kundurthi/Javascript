const person = {
  firstName : "John",
  lastName : "Doe",
  age : 50,
  eyeColor : "blue"
};

let entries = Object.entries(person);

for (let [key, value] of entries) {
    console.log(key + ' : '+value);
}

// forEach
entries.forEach(([key, value]) => {
    console.log(key + ' : '+value);
});

const myMap = new Map(entries);
console.log(myMap)
console.log('-----------------')
const mapEntries = [
  ['name', 'Alice'],
  ['age', 25],
  ['country', 'India']
];

// Object.fromEntries will convert list of key and value array of array
const object  = Object.fromEntries(mapEntries);
console.log(object)

