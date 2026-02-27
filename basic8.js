//quas 1
const load1 = async (src) => {
    return new Promise((resolve, reject) => {
      let script = document.createElement("script")
      script.src = src
      script.onload = () => {
        resolve(src)
      }
      document.head.append(script)
    })
  }
  let a =loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js")
  a.then((value)=>{
console.log(value);
  })
  //q 2
  const load = async (src) => {
    return new Promise((resolve, reject) => {
      let script = document.createElement("script")
      script.src = src
      script.onload = () => {
        resolve(src)
      }
      document.head.append(script)
    })
  }
  const main = async () => {
    let a = await ("https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js")
    console.log(a)
  }
  main()
  //q 3
  let p= ()=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        reject(new Error("this is not acceptable"))
      },3000)
    })
  }
  let a=async()=>{
    try{ 
    let c=await p()
    console.log(c)
    }
    catch(err){
      console.log(err)
    }
  }
  a()
  //q4
  let p1=async()=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
        
      },2000)
      resolve(10)
    })
  }
  let p2=async()=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
  
      },5000)
      resolve(20)
    })
  }
  let p3=async()=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
  
      },6000)
      resolve(30)
    })
  }
  let p4=async()=>{
    return new Promise((resolve,reject)=>{
      setTimeout(()=>{
  
      },7000)
      resolve(40)
    })
  }
  const run=async()=>{
    console.time("run")
    let a1=await p1()
    console.log(a1)
    let a2=await p2()
    console.log(a2)
    let a3=await p3()
    console.log(a3)
    let a4=await p4()
    console.log(a4)
    
  }