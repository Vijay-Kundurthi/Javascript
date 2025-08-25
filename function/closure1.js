// since var is global scope it will be broken
for (var i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log("Broken:", i);
  }, 1000);
}
// function closure for first example
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(function() {
        console.log('Fixed with closure: ',j)
    })
  })(i);
}
// let is block level scope for Es6 will wont break
for (let i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log("Using let:", i);
  }, 1000);
}