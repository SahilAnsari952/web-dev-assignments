// Q8. Handle Errors Using Try and Catch
// checkResult() resolves with "Pass" for marks >= 40, otherwise rejects with "Fail".

function checkResult(marks) {
    return new Promise(function (resolve, reject) {
        if (marks >= 40) {
            resolve("Pass");
        } else {
            reject("Fail");
        }
    });
}

async function showResult(marks) {
    try {
        // If the Promise resolves, the result is stored here
        const result = await checkResult(marks);
        console.log("Marks " + marks + ":", result);
    } catch (error) {
        // If the Promise rejects, the code jumps here
        console.log("Marks " + marks + ":", error);
    }
}

showResult(75); // Pass
showResult(30); // Fail
