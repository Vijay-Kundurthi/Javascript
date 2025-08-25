
// remove negative number from array
const numbers = [10, 20, -5, 30, -24, -34, 4,  1];

const removeNegFromArray = (values, callback) => {
    const newArray = [];
    if (values === undefined || typeof values === 'string') {
        throw new Error(`'${values}' is Invalid type, please use Array type`);
    }
    // If array is undefined or empty return empty object
    if (values?.length < 0) {
        return [];
    }
    for (let index = 0; index < values.length; index++) {
        if(callback(values[index], index)) {
            newArray.push(values[index]);
        }
    }
    return newArray;
}

const positveValues = removeNegFromArray('ja', (value) => value >= 0);
console.log(positveValues);