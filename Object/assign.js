const person1 = {
    firstName: 'viay',
    lastName: 'kundurthi',
    age: 30
}
const person2 = {
    age: 40,
    gender: 'M'
}

Object.assign(person1, person2);

console.log(person1);