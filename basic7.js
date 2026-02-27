
let p=new Promise((resolve,reject)=>{
    setTimeout(()=>{
      alert("Hey I am  resolved")
      console.log("very good")
    
      resolve(1);
    },1000)
  })
  let promise=new Promise(function(resolve,reject){
    alert("Hello")
    resolve(56)
  })
  console.log(promise)
  async function harry(){
  let p1= new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve("value 1")
    },1000)
  })
    let p2=new Promise((resolve,reject)=>{
      setTimeout(()=>{
        resolve("value 2")
      },5000)
    })
  
  let a=await p1
    console.log(a)
  let b=await p2
    console.log(b)
  
  console.log("welcom here")
  return[a,b]
  }
  let c=harry()
  c.then((value)=>{
    console.log(c)
  })