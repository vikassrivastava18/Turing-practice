// the promise becomes resolved immediately upon creation
let promise = new Promise(
    resolve => setTimeout(() => resolve("Done!!"), 2000)
);

promise.then(val =>console.log(val)); // done! (shows up right now)


new Promise((resolve, reject) => {
  throw new Error("error");
})
  // triggers first
  .catch(err => console.log(String(err)))  // <-- .catch shows the error
  .finally(() => console.log("Promise completed")) 


let promise2 = new Promise(function(resolve, reject) {
  resolve(100);

  setTimeout(() => resolve(2), 1000);
});

// promise2.then(val => console.log("Value: ", val));

function delay(ms) {
  // your code
  return new Promise(resolve => setTimeout(resolve, ms));
}

delay(3000).then((val) => console.log('runs after 3 seconds with value: ', val));