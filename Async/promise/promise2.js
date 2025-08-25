const myDisplayFn = () => {
    console.log('Welcome to the javascript...')
}
setTimeout(myDisplayFn, 3000);
console.log('callback Finished execution...');


// example with Promise
const myPromise = new Promise((resolve, reject) => {
    setTimeout(()=> {resolve('Iam robot AI')}, 3000);
});

myPromise.then((data)=> {console.log(data)});
console.log('promise Finished execution...');