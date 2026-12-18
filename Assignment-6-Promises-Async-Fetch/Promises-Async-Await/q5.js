// Q5. Create an Async Function
// An async function always returns a Promise, so we can use .then() on it.

async function greet() {
    return "Welcome to JavaScript";
}

greet().then(function (message) {
    console.log(message);
});
