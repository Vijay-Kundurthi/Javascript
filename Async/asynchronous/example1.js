
const squareFn = (value, callback) => {
    return `Square of ${value} is ${callback(value)}` ;
}

const result = squareFn(25, (value) => value * value);

// predefine asynchrous function in javascript.
setTimeout(() => {
    console.log('Wait for 3 sections');
}, 3000)

console.log('Result:', result);
document.getElementById('demo').innerHTML = 'Hello';
