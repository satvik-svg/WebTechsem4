// const person= {
//     name:"Sanyam",
//     age:19,
//     address:{
//         city:"Ghaziabad",
//         state:"Uttar Pradesh",
//         pin:201013
//     }
// };

// console.log(person.name);
// console.log(person.address);
// console.log(person.address.state);

//========================================================================================================

// class Person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
//     greet(){
//         console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
//         console.log(this);
//         function innerGreet(){
//             console.log(`Inner Greet: Hello, my name is ${this.name} and I am ${this.age} years old.`);
            
//         }
//         innerGreet.call(this);
//     }
// }

//=========================================================================================

// Destructuring objects
const person={
    name:"Sanyam",
    age:19,
    pin:201013,
}
// const{name,age}=person;
// console.log(name);
// console.log(age);

const[a, ,b]={name,age,pin}
console.log(a);
console.log(b);
//=========================================================================================

