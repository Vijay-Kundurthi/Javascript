const users = ['Vijay', 'Bob', 'Adam', 'Jack'];

const myForEach = (users, callbackFn) => {
    for (let i = 0; i < users.length; i++) {
        callbackFn(users[i]);
    }
}

myForEach(users, (user) => {
    console.log('Name:', user);
})

const myReduce = (array, callback, initialValue) => {
    let accumalator = initialValue;
    let startIndex = 0;

    // If initialValue is not provided, then use first index of the array
    if(initialValue === undefined) {
        accumalator = array[0];
        startIndex = 1;
    }

    for (let index = startIndex; index < array.length; index ++) {
        accumalator = callback(accumalator, array[index], index, array)
    }
    return accumalator;
}
const numbers = [10, 20, 30, 40];
const sum = myReduce(numbers, (accumalator, currentValue) => {
    return accumalator + currentValue;
}, 100);

console.log("Sum:", sum);
const userData = ['Kundurthi', 'Vijay']
const user = myReduce(userData, (accumalator, currentValue) => {
    return accumalator + ' ' + currentValue;
}, undefined);

console.log(user);
