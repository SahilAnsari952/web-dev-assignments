// Q7. Addition Using Async/Await
// calculateSum(a, b) returns a Promise; displaySum() uses await to get the result.

function calculateSum(a, b) {
    return new Promise(function (resolve) {
        resolve(a + b);
    });
}

async function displaySum() {
    const sum = await calculateSum(25, 15);
    console.log("Sum:", sum);
}

displaySum();
