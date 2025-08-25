const person = {
    name: 'Vijay',
    sayHello: function() {
        console.log('Hi , '+this.name)
    }
}

//const boundGreat = person.sayHello; // this objec loss
const boundGreat = person.sayHello.bind(person); // person bind the context field

boundGreat();

// callback
function sayHello(name) {
    console.log(this.message +name);
}
const obj = {message:'Hello !'}
setTimeout(sayHello.bind(obj, 'vijay'), 2000); // asynchronous

// mutliply
function mutliply(a, b) {
   return a * b
}

const double = mutliply.bind(null, 10);

console.log(double(4));

class Button {
    constructor(label) {
        this.label = label;
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        document.querySelector('#demo').innerHTML = 'Clicked:' +this.label;
    }
}

const b = new Button('Sumbit');
document.getElementById('btn').addEventListener('click', b.handleClick)
