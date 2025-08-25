// syntax of promise object
const myPromise = new Promise(function(resolve, reject) => {
    resolve(); // when secucess
    reject(); // when reject
})

# promise object properties
    pending ---> undefined
    fullfilled --> a result value
    rejected --> error object.

# how to use promise

myPromise.then(
    function(response); // code if success
    function(error); // code if some error
)