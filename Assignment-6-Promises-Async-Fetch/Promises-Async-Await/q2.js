// Q2. Resolve and Reject
// Resolves with "Success" if x is 10, otherwise rejects with "Something went wrong".

function checkNumber(x) {
    return new Promise(function (resolve, reject) {
        if (x === 10) {
            resolve("Success");
        } else {
            reject("Something went wrong");
        }
    });
}

// Case 1: x = 10 -> resolved, handled by .then()
checkNumber(10)
    .then(function (result) {
        console.log("x = 10:", result);
    })
    .catch(function (error) {
        console.log("x = 10:", error);
    });

// Case 2: x = 5 -> rejected, handled by .catch()
checkNumber(5)
    .then(function (result) {
        console.log("x = 5:", result);
    })
    .catch(function (error) {
        console.log("x = 5:", error);
    });
