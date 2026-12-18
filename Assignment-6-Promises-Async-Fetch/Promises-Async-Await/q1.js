// Q1. Create a Promise
// myPromise() returns a Promise that resolves with "Hello Students".

function myPromise() {
    return new Promise(function (resolve) {
        resolve("Hello Students");
    });
}

// .then() runs when the Promise is resolved
myPromise().then(function (message) {
    console.log(message);
});
