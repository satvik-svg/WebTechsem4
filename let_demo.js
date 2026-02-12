//let discovered in ES6
//not hoisted like var
//no redeclaration in same scope but allowed in child scope
//block and function scoped


//redeclaration example
// {
//     let x=50;
//     console.log(x); //50
//     {
//         let x=100;
//         let y=200;
//         console.log(y); //200
//         console.log(x); //100
//     }
// }


//redeclaration example
{
    let x=50;
    console.log(x); //50
    if(true){
        let x=100;
        console.log(x); //100
    }
    console.log(x); //50
}