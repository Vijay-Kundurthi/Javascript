// predefine functions
const users = ['Vijay', 'Bob', 'Adam', 'Jack'];

// forEach
console.log('---------forEach---------')
users.forEach(user => {
    console.log(user)
});

// reduce
console.log('---------reduce---------')
const result = users.reduce((acc, curr) => {
    const combined = acc + ', ' + curr;
    return combined;
});
console.log('Final result:', result);

// timer
console.log('-------Display timer')
console.log('-----Intervals----------')
setInterval(() => {
    const date = new Date();
    console.log('Time:', date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds())
}, 1000);