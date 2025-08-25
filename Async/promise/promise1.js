const myPromise = new Promise(function(resolve, reject){
    const x = 0;
    if (x === 0) {
        resolve('OK');
    } else {
        reject('Error')
    }
});
function myDisplayFn(data) {
    console.log('First Result:', data)
}
myPromise.then(
    function(value) {myDisplayFn(value)},
    function(error) {myDisplayFn(error)}
);

console.log('First function end...')

// re create promise function using arrow function
const userPromise = new Promise((resolve, reject) => {
    const user = '';
    if (user) {
        resolve('Succuss...')
    } else {
        reject('Failed...')
    }
    
});

const myDisplayFn1 = (result) => {
    console.log(`Second Result: ${result}`)
}

userPromise.then(
    (value) => {myDisplayFn1(value)},
    (error) => {myDisplayFn1(error)}
);

console.log('Second function end...');

