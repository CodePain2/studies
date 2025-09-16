// let task = new Promise((resolve, reject) => {
//     let success = true;
//     setTimeout(() => {
//         if (success) {
//             resolve("Task completed");
//         } else {
//             reject("Task failed");
//         }
//     }, 2000);
// })
// task.then((success)=>{
//     console.log(success)
// })
// .catch((reject)=>console.log(reject))

//////////////////
// async function check(){
//     try{

//         let condition = await task
//         console.log(condition)
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// check()
// let NewPromise = new Promise((resolve,reject)=>{
//     let condition = true
//     setTimeout(() => {
//         if (condition) {
//             resolve({user: "Alice", level: 5})
//         } else {
//              reject("It was an error")
//         }
//     }, 1500);
// })
// async function check(){
//    try {
//      let values  = await NewPromise
//     console.log(values.user)
//    } catch (error) {
//     console.log(error)
//    }
// }
// check()

let NewPromise = new Promise((resolve,reject)=>{
    let condition = true
    setTimeout(() => {
        if (condition) {
            resolve({user: "admin", password: 1234})
        } else {
             reject("The condition is false")
        }
    }, 1500);
})
// async function check(){
//    try {
//      let {user , password}  = await NewPromise
//     if (user === "admin" && password == 1234) {
//         console.log("Login successful")
//     } else {
//         console.log("Invalid credentials")
//     }
//    } catch (error) {
//     console.log(error)
//    }
// }
// check() 
NewPromise.then(({ user, password }) => {
    if (user === "admin" && password === 1234) {
        console.log("Login successful");
    } else {
        console.log("Invalid credentials");
    }
}).catch((error) => {
    console.log(error);
});