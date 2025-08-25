function add() {
    let counter = 0;
    function plus() {counter += 1;}
    plus();
    return counter;
}

console.log(add()); // 1
console.log(add());  // 1

function add1() {
    let counter = 0;
    return function increment() {
        return ++counter;
    }
}
increment = add1();
console.log(increment()); // 1
console.log(increment());  // 2
console.log(increment());  // 3

