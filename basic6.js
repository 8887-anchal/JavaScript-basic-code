/*let promise=new promise(function (resolve,reject) {
    alert("Hello")
   resolve(8) 
})
console.log("Hello mam")
setTimeout(function(){
    console.log("Hello sir")
},1000)
let p1=new Promise((resolve,reject)=>{
  setTimeout(()=>{
    alert("Hey I am not resolved")
    console.log("very good")
  
    resolve(1);
  },1000)
})*/
let p=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("Hello")
    },1000)
})
p.then(()=>{
    console.log("good")
})
async function annu(){
    console.log("yes")
    return 5
}