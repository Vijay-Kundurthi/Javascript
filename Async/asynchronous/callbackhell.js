 
function doStep1(value, callback) {
    callback(value + 1);
}
function doStep2(value, callback) {
    callback(value + 2);
}
function doStep3(value, callback) {
    callback(value + 3);
}
function doSomething() {
    let result = 0;
    result = doStep1(result, (result1) => {
        doStep2(result1, (result2) => {
            doStep3(result2, (result3) => {
                console.log('Result:', result3)
            })
        })
    });
}

doSomething();