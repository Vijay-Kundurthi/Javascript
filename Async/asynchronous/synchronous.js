 
function doStep1(value) {
    return value + 1;
}
function doStep2(value) {
    return value + 2;
}
function doStep3(value) {
    return value + 3;
}
function doSomething() {
    let result = 0;
    result = doStep1(result);
    result = doStep2(result);
    result = doStep3(result);
    console.log('Result:', result)
}

doSomething();