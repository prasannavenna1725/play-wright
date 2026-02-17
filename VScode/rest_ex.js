//before the rest operator
const arr = [1,2,3,4,5];

const first = arr[0];   //extracting the irst element
const rest = arr.slice(1);  //collecting the rest of the elements


console.log("first element:",first);
console.log("rest of the elements:",rest); //[2,3,4,5]

//after the rest operator syntax:const [parts] = [full array]
const [first1, ...rest1] = [89,2,3,4,5];
console.log("first element :",first1);
console.log("rest of the elements:",rest1);  //[2,3,4,5]

function sum(...numbers){
    let total = 0;
    for(let n of numbers) {
        total +=n;
    }
    return total;

}

console.log(sum(2,4));   //6
console.log(sum(1,2,3,4));  //10

//ex2
function greet(message,...names)
{
console.log(message);
console.log(names);
}
greet('hello','ankitha','sai','madhu');
const user = {

};


//rest operator in objects (deconstructing)
const user1 = {
    name : lucky,
    role : associate,
    experience : fresher 
    location : hyderabad
};

const {name,role,  ...otherdetails} = user1;

console.log(name);
console.log(role);
console.log(otherdetails);
