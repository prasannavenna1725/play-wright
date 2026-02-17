function getData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>
        {
            resolve("Data received");
        },2000);
    });
} 
async function showData(){
    console.log("fetching data..");
const result = await getData();
console.log(result);

}
showData();


//example 2


async function sayhi()
{
 return "my world";
}

async function showMessage()
{
    const message = await sayhi();
    console.log(message);
}
showMessage();

