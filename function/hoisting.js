
sayHi(); // it works for function declaration

function sayHi() {
    console.log('Hello...');
}

sayHello(); // it doesn't work with function Expression

sayHello = function() {
    console.log('Hello....');
    
}

sayOk(); // it it doesn't work for Arraw declaration.

sayOk = () => {
  console.log('Hello....');  
}