// call is predefine function in javascript

const person = {
    displayName: function() {
        console.log(this.firstName + ' ' + this.lastName);
        
    }
}
const person1 = {
    firstName: 'Vijay',
    lastName: 'Kundurthi'
}
const person2 = {
    firstName: 'Raj',
    lastName: 'Tumu'
}

person.displayName.call(person1);
person.displayName.call(person2);

// note call function for this keyword

// with args

const personA = {
    display: function(city, country) {
        console.log(this.firstName + ' ' + this.lastName);
        console.log(city +" "+country);
    }
}

personA.display.call(person1, 'Hyderbad', 'India');

