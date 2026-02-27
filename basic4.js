//browser property

obj={1:"Anchal",2:"Shibu",3:"Annu"}
console.table(obj)
let a=prompt("Enter the age")
a=Number.parseInt(a)
alert("you can",a>18?"drive":"not drive")
let runAgain=true;
while(runAgain){
    const candrive=(age)=>{
        return age>18?true:false
    }
    alert("you can",a>18?"drive":"not drive")
}
