// Q4. Promise with Addition
// addNumbers(a, b) returns a Promise that resolves with the sum.

function addNumbers(a, b) {
    return new Promise(function (resolve) {
        const sum = a + b;
        resolve(sum);
    });
}

addNumbers(10, 20).then(function (sum) {
    console.log("Sum:", sum);
});
