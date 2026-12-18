// Q6. Use Async and Await
// getData() returns a Promise; showData() waits for it using await.

function getData() {
    return new Promise(function (resolve) {
        resolve("Data received successfully");
    });
}

async function showData() {
    const result = await getData(); // waits until the Promise is resolved
    console.log(result);
}

showData();
