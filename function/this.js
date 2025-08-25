console.log(this);

function sayThis() {
    console.log(this)
}

sayThis();

const person = {
    name: 'Vijay',
    getName() {
        console.log(this.name)
    }
}

person.getName();

const product  = {
    name: 'Apple',
    getName: () => {
        console.log(this.name);  // This won't allowed in array functions it display undefined
    }
}
product.getName();

