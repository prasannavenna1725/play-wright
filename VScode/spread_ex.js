const arr = [1,2,3];
console.log("Original array:",arr);

//before the spread operator
const newArr = [5,6, arr[0],arr[1], arr[2]];
console.log("New array(before spread operator):",newArr)

//after the spread operator
const newArr1 = [5,6, ...arr];
console.log("New array (after spread operator):",newArr)


//ex1
const arr1 = [1,2,3];
const arr2 = [4,5,6];
const combined = [...arr1, ...arr2];
console.log("combined array:",combined);


function sum(a,b,c) {
 return (a+b+c);
}

const nums = (1,2,3);
const result = sum(...nums);
console.log("result of sum:", result);